'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { backendFetch, errorMessage } from '@/lib/backend';
import type { TermsStatus } from '@/lib/terms';

type MeResponse = { id: string; email: string; terms: TermsStatus };

/** Situação do usuário atual em relação à versão vigente dos termos. */
export async function getTermsStatus() {
  try {
    const me = await backendFetch<MeResponse>('/me');
    return { success: true, data: me.terms };
  } catch {
    return { success: false, data: null };
  }
}

/**
 * Registra o aceite. O IP e o navegador vêm dos cabeçalhos da requisição do usuário: o backend só vê o
 * servidor Next.js, então eles são repassados aqui como evidência do aceite.
 */
export async function acceptTerms(version: string) {
  try {
    const h = await headers();
    const ipAddress = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || null;
    const userAgent = h.get('user-agent');

    const data = await backendFetch<TermsStatus>('/me/terms', {
      method: 'POST',
      body: { version, ipAddress, userAgent },
    });
    revalidatePath('/', 'layout');
    return { success: true, message: 'Termos aceitos. Bem-vindo ao Fintrack!', data };
  } catch (error) {
    return { success: false, message: errorMessage(error, 'Não foi possível registrar o aceite.'), data: null };
  }
}
