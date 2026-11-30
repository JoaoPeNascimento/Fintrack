'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import toast from 'react-hot-toast';
import { acceptTerms } from '@/actions/terms';

export default function TermsAcceptanceForm({ version, callbackUrl }: { version: string; callbackUrl: string }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleAccept = () => {
    startTransition(async () => {
      const result = await acceptTerms(version);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      router.replace(callbackUrl);
      router.refresh();
    });
  };

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (checked) handleAccept();
      }}
    >
      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="mt-0.5 w-5 h-5 shrink-0 accent-[var(--primary)] cursor-pointer"
          required
        />
        <span className="text-sm text-fg leading-relaxed">
          Li e aceito os{' '}
          <a href="/termos#termos" target="_blank" className="text-primary underline underline-offset-2">Termos de Uso</a>{' '}
          e a{' '}
          <a href="/termos#privacidade" target="_blank" className="text-primary underline underline-offset-2">Política de Privacidade</a>{' '}
          do Fintrack, e concordo com o tratamento dos meus dados nas condições descritas.
        </span>
      </label>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3">
        <button
          type="button"
          className="btn btn-ghost"
          disabled={pending}
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          Não aceito, sair
        </button>
        <button type="submit" className="btn btn-primary" disabled={!checked || pending}>
          {pending ? 'Registrando…' : 'Aceitar e continuar'}
        </button>
      </div>

      <p className="text-xs text-muted">
        Ao aceitar, registramos a data e hora, a versão dos termos, seu endereço IP e o navegador usado, como
        comprovante do seu consentimento.
      </p>
    </form>
  );
}
