"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { adminInput, adminPrimary } from "./admin-shell";

/** Login da demonstração (lib/demo/database.ts): qualquer e-mail e senha entram como o usuário da demo. */
export function LoginForm() {
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState(false);

  // Já logado: vai direto para a lista.
  useEffect(() => {
    getSupabase()
      ?.auth.getSession()
      .then(({ data }) => {
        if (data.session) window.location.replace("/admin/");
      });
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabase();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(undefined);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    setPending(false);
    if (authError) {
      return setError(authError.message);
    }
    window.location.replace("/admin/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-3xl bg-surface p-8 shadow-[0_1px_2px_rgba(38,38,38,0.04),0_4px_12px_-4px_rgba(38,38,38,0.1)]">
        <Image src="/media/brand/simbolo-vispe-preto-326.png" alt="" width={36} height={36} className="h-9 w-9" />
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-ink">Admin do blog</h1>
        <p className="mt-1 text-sm text-fg-muted">
          Versão de demonstração: entre com qualquer e-mail e senha. As alterações ficam só neste navegador.
        </p>
        <label className="mt-6 block text-sm font-medium text-fg">
          E-mail
          <input name="email" type="email" autoComplete="email" required defaultValue="demo@example.com" className={adminInput} />
        </label>
        <label className="mt-4 block text-sm font-medium text-fg">
          Senha
          <input name="password" type="password" autoComplete="current-password" required defaultValue="demo" className={adminInput} />
        </label>
        {error && (
          <p role="alert" className="mt-4 text-sm font-medium text-brand-dark">
            {error}
          </p>
        )}
        <button type="submit" disabled={pending} className={`${adminPrimary} mt-6 w-full`}>
          {pending ? "Entrando…" : "Entrar"}
        </button>
      </form>
    </main>
  );
}
