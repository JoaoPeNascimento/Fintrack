import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';
import TermsAcceptanceForm from '@/components/TermsAcceptanceForm';
import { getCurrentSession } from '@/lib/backend';
import { getTermsStatus } from '@/actions/terms';
import { ACCEPTANCE_HIGHLIGHTS, TERMS_UPDATED_AT, TERMS_VERSION } from '@/lib/legal';
import { safeCallbackUrl } from '@/lib/terms';

export const metadata: Metadata = {
  title: 'Aceite dos termos — Fintrack',
};

/**
 * Exibida no primeiro acesso (logo após a criação da conta pelo login com Google) e sempre que uma
 * nova versão dos termos for publicada.
 */
export default async function AcceptTermsPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[] }>;
}) {
  const session = await getCurrentSession();
  if (!session) {
    redirect('/');
  }

  const callbackUrl = safeCallbackUrl((await searchParams).callbackUrl);
  const status = await getTermsStatus();
  if (status.success && status.data?.accepted) {
    redirect(callbackUrl);
  }

  const isUpdate = Boolean(status.data?.acceptedVersion);
  const firstName = session.user?.name?.split(' ')[0];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <header className="w-full border-b border-line bg-surface/90">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12">
        <section className="card p-5 sm:p-8 flex flex-col gap-6">
          <div>
            <p className="eyebrow text-primary mb-2">{isUpdate ? 'Termos atualizados' : 'Antes de começar'}</p>
            <h1 className="text-2xl font-semibold text-fg tracking-tight">
              {isUpdate
                ? 'Atualizamos nossos Termos de Uso e Política de Privacidade'
                : `${firstName ? `${firstName}, ` : ''}falta só aceitar os termos`}
            </h1>
            <p className="text-sm text-muted leading-relaxed mt-2">
              {isUpdate
                ? 'Para continuar usando o Fintrack, leia e aceite a nova versão.'
                : 'Sua conta foi criada com os dados do Google. Para usar o Fintrack, leia e aceite os Termos de Uso e a Política de Privacidade.'}{' '}
              Versão <span className="num">{TERMS_VERSION}</span>, de {TERMS_UPDATED_AT}.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface-2/50 p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-fg mb-3">Resumo do que você precisa saber</h2>
            <ul className="space-y-2.5">
              {ACCEPTANCE_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/termos"
              target="_blank"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-2 mt-4"
            >
              Ler os Termos de Uso e a Política de Privacidade completos
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <TermsAcceptanceForm version={TERMS_VERSION} callbackUrl={callbackUrl} />
        </section>
      </main>
    </div>
  );
}
