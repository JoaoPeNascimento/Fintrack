import { cache } from 'react';
import { SignJWT } from 'jose';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

// Server-only: every call to the Spring Boot API goes through here, so the
// shared secret and the signed token never reach the browser.

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080';
const JWT_ISSUER = 'fintrack-web';
const JWT_AUDIENCE = 'fintrack-api';

export class BackendError extends Error {
  /** Código estável enviado pela API em alguns erros (ex.: `TERMS_NOT_ACCEPTED`). */
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

type BackendUser = {
  email: string;
  name?: string | null;
  image?: string | null;
};

/**
 * Sessão da requisição atual, memoizada por requisição: a página e todas as chamadas ao backend feitas
 * durante a mesma renderização compartilham uma única leitura. Fora de uma renderização (ex.: Server
 * Action disparada pelo navegador) `cache` não memoiza e cada chamada lê a sessão normalmente.
 */
export const getCurrentSession = cache(() => getServerSession(authOptions));

/** Um token por usuário e requisição (argumentos primitivos para o `cache` reconhecer a repetição). */
const backendTokenFor = cache((email: string, name: string | null, image: string | null) =>
  signBackendToken({ email, name, image })
);

async function signBackendToken(user: BackendUser) {
  const secret = process.env.BACKEND_JWT_SECRET;
  if (!secret) {
    throw new BackendError(500, 'BACKEND_JWT_SECRET não configurado.');
  }

  return new SignJWT({ name: user.name ?? undefined, picture: user.image ?? undefined })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.email)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime('5m')
    .sign(new TextEncoder().encode(secret));
}

/** Calls the backend on behalf of the given user. */
export async function callBackend<T>(
  user: BackendUser,
  path: string,
  init: { method?: string; body?: unknown } = {}
): Promise<T> {
  const token = await backendTokenFor(user.email, user.name ?? null, user.image ?? null);

  const response = await fetch(`${BACKEND_URL}/api/v1${path}`, {
    method: init.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
  });

  if (!response.ok) {
    // TEMP (diagnóstico de deploy): remover depois que o login em produção funcionar.
    if (response.status === 401) {
      const secret = process.env.BACKEND_JWT_SECRET ?? '';
      const { createHash } = await import('node:crypto');
      console.error('[backend-401]', {
        url: `${BACKEND_URL}/api/v1${path}`,
        secretLength: secret.length,
        secretSha256Prefix: createHash('sha256').update(secret).digest('hex').slice(0, 12),
        wwwAuthenticate: response.headers.get('www-authenticate'),
      });
    }
    const payload = await response.json().catch(() => null);
    const message =
      payload?.message ||
      (response.status === 401 ? 'Você precisa estar logado.' : 'Erro ao comunicar com o servidor.');
    throw new BackendError(response.status, message, payload?.code);
  }

  if (response.status === 204) {
    return undefined as T;
  }
  return response.json() as Promise<T>;
}

/** Calls the backend on behalf of the user in the current NextAuth session. */
export async function backendFetch<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const session = await getCurrentSession();
  if (!session?.user?.email) {
    throw new BackendError(401, 'Você precisa estar logado.');
  }
  return callBackend<T>(session.user as BackendUser, path, init);
}

/**
 * Prefixo das rotas de gastos, cartões e despesas fixas: vazio para os dados do próprio usuário, ou
 * `/shared/<ownerId>` para agir sobre os dados que outro usuário compartilhou com ele.
 */
export function scopePath(ownerId?: string | null) {
  return ownerId ? `/shared/${encodeURIComponent(ownerId)}` : '';
}

export function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}
