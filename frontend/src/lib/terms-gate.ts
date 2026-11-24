import { redirect } from 'next/navigation';
import { getTermsStatus } from '@/actions/terms';
import { TERMS_ACCEPT_PATH, type TermsStatus } from '@/lib/terms';

/**
 * Usado no topo das páginas autenticadas: quem ainda não aceitou a versão vigente dos termos é levado à
 * tela de aceite e depois volta para `returnTo`.
 *
 * Se a consulta falhar (backend fora do ar), a página segue normalmente: a API continua recusando os
 * dados de quem não aceitou, e a página já mostra o próprio aviso de falha de carregamento.
 */
export async function requireAcceptedTerms(returnTo: string): Promise<TermsStatus | null> {
  const status = await getTermsStatus();
  if (status.success && status.data && !status.data.accepted) {
    redirect(`${TERMS_ACCEPT_PATH}?callbackUrl=${encodeURIComponent(returnTo)}`);
  }
  return status.data;
}
