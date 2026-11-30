import type { Metadata } from 'next';
import Link from 'next/link';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';
import LegalDocument from '@/components/LegalDocument';
import { getCurrentSession } from '@/lib/backend';
import {
  CONTROLLER_NAME,
  DATA_COLLECTED,
  NOT_COLLECTED,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  TERMS_UPDATED_AT,
  TERMS_VERSION,
} from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Termos de Uso e Política de Privacidade — Fintrack',
  description: 'Regras de uso do Fintrack, quais dados coletamos, para que usamos e quais são os seus direitos.',
};

/** Página pública: precisa poder ser lida antes do login e do aceite. */
export default async function TermsPage() {
  const session = await getCurrentSession();
  const contactEmail = process.env.LEGAL_CONTACT_EMAIL?.trim();
  const backHref = session ? '/dashboard' : '/';

  const toc = [
    { href: '#termos', label: 'Termos de Uso' },
    { href: '#privacidade', label: 'Política de Privacidade' },
    { href: '#dados-coletados', label: 'Dados coletados' },
    { href: '#direitos', label: 'Seus direitos' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 w-full border-b border-line bg-surface/90 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href={backHref} aria-label="Fintrack — início">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href={backHref} className="btn btn-ghost">Voltar</Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8">
        <div>
          <p className="eyebrow text-primary mb-2">Documentos legais</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-fg tracking-tight">Termos de Uso e Política de Privacidade</h1>
          <p className="text-sm text-muted mt-3">
            Versão <span className="num">{TERMS_VERSION}</span> · Atualizado em {TERMS_UPDATED_AT}
          </p>
          <nav aria-label="Nesta página" className="flex flex-wrap gap-2 mt-5">
            {toc.map((item) => (
              <a key={item.href} href={item.href} className="badge hover:text-fg transition-colors">{item.label}</a>
            ))}
          </nav>
        </div>

        <section id="termos" className="card p-5 sm:p-8 scroll-mt-24">
          <h2 className="text-xl sm:text-2xl font-semibold text-fg mb-6">Termos de Uso</h2>
          <LegalDocument sections={TERMS_SECTIONS} />
        </section>

        <section id="privacidade" className="card p-5 sm:p-8 scroll-mt-24 flex flex-col gap-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-fg">Política de Privacidade</h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed mt-3">
              Esta política explica como {CONTROLLER_NAME}, controlador dos dados, trata suas informações pessoais
              no Fintrack, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
          </div>

          <div id="dados-coletados" className="scroll-mt-24 flex flex-col gap-3">
            <h3 className="text-base sm:text-lg font-semibold text-fg">Quais dados coletamos</h3>
            <div className="flex flex-col gap-3">
              {DATA_COLLECTED.map((item) => (
                <article key={item.category} className="rounded-lg border border-line p-4">
                  <h4 className="text-sm font-semibold text-fg">{item.category}</h4>
                  <dl className="grid grid-cols-1 sm:grid-cols-[9rem_1fr] gap-x-4 gap-y-1.5 mt-2 text-sm">
                    <dt className="text-muted font-medium">Dados</dt>
                    <dd className="text-fg">{item.data}</dd>
                    <dt className="text-muted font-medium">Origem</dt>
                    <dd className="text-fg">{item.source}</dd>
                    <dt className="text-muted font-medium">Finalidade</dt>
                    <dd className="text-fg">{item.purpose}</dd>
                    <dt className="text-muted font-medium">Base legal (LGPD)</dt>
                    <dd className="text-fg">{item.legalBasis}</dd>
                  </dl>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-base sm:text-lg font-semibold text-fg">O que não coletamos</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-muted leading-relaxed marker:text-accent">
              {NOT_COLLECTED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <LegalDocument sections={PRIVACY_SECTIONS} />
        </section>

        <section id="contato" className="card p-5 sm:p-8 scroll-mt-24">
          <h2 className="text-xl font-semibold text-fg">Contato e encarregado de dados</h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed mt-3">
            Para dúvidas sobre estes termos, pedidos sobre seus dados pessoais (acesso, correção, exportação,
            exclusão da conta) ou para relatar falhas de segurança, fale com o encarregado de dados de {CONTROLLER_NAME}:
          </p>
          <p className="mt-3 text-base font-medium">
            {contactEmail ? (
              <a href={`mailto:${contactEmail}`} className="text-primary underline underline-offset-2">{contactEmail}</a>
            ) : (
              <span className="text-danger">E-mail de contato ainda não configurado (LEGAL_CONTACT_EMAIL).</span>
            )}
          </p>
        </section>
      </main>
    </div>
  );
}
