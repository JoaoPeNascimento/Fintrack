// Tipos e utilidades do aceite dos termos, usados no servidor e no navegador.

export type TermsStatus = {
  currentVersion: string;
  acceptedVersion: string | null;
  acceptedAt: string | null;
  accepted: boolean;
};

export const TERMS_ACCEPT_PATH = '/termos/aceite';

/**
 * Só aceita caminhos internos, para o parâmetro `callbackUrl` não virar um redirecionamento aberto, e
 * nunca a própria tela de aceite (evita laço de redirecionamento).
 */
export function safeCallbackUrl(value: string | string[] | undefined | null, fallback = '/dashboard') {
  const url = Array.isArray(value) ? value[0] : value;
  if (!url || !url.startsWith('/') || url.startsWith('//') || url.startsWith('/\\') || url.startsWith(TERMS_ACCEPT_PATH)) {
    return fallback;
  }
  return url;
}

export function formatAcceptedAt(iso: string | null) {
  if (!iso) return null;
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'America/Sao_Paulo',
  }).format(new Date(iso));
}
