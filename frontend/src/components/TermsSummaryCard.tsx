import Link from 'next/link';
import { formatAcceptedAt, type TermsStatus } from '@/lib/terms';

/** Card do perfil: mostra qual versão dos termos o usuário aceitou e quando. */
export default function TermsSummaryCard({ terms }: { terms: TermsStatus | null }) {
  const acceptedAt = formatAcceptedAt(terms?.acceptedAt ?? null);

  return (
    <section className="card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold text-fg">Termos e privacidade</h2>
        <p className="text-sm text-muted mt-1">
          {acceptedAt ? (
            <>
              Você aceitou a versão <span className="num">{terms?.acceptedVersion}</span> em {acceptedAt}.
            </>
          ) : (
            'Veja quais dados coletamos, para que usamos e como exercer seus direitos.'
          )}
        </p>
      </div>
      <Link href="/termos" className="btn btn-ghost shrink-0">Ver termos e privacidade</Link>
    </section>
  );
}
