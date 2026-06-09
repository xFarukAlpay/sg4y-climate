"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/app/actions";

export default function LoginPage() {
  const [state, formAction] = useActionState(loginAction, { error: "" });

  return (
    <main className="flex min-h-screen items-center justify-center bg-basin px-4">
      <form action={formAction} className="grid w-full max-w-md gap-4 rounded-lg bg-white p-8 shadow-glow">
        <Link href="/tr" className="text-sm font-extrabold uppercase text-sky">
          SG4Y-CLIMATE
        </Link>
        <h1 className="text-3xl font-extrabold text-ink">Yönetim Girişi</h1>
        {state.error ? <p className="rounded-md bg-amber/15 px-3 py-2 text-sm font-bold text-ink">{state.error}</p> : null}
        <input name="email" type="email" required placeholder="E-posta" className="rounded-md border border-ink/15 px-4 py-3 outline-none focus:border-sky" />
        <input name="password" type="password" required placeholder="Şifre" className="rounded-md border border-ink/15 px-4 py-3 outline-none focus:border-sky" />
        <button className="rounded-full bg-basin px-5 py-3 font-extrabold text-white">Giriş Yap</button>
      </form>
    </main>
  );
}
