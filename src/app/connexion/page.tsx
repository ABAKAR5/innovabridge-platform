"use client";

import { useState } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthScreen, { AuthField, PasswordInput, authInputClass } from "@/components/auth/AuthScreen";
import Header from "@/components/layout/Header";
import { homeForRole } from "@/lib/roles";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await signIn("credentials", { email, password, redirect: false });
      if (!res || res.error) {
        setError(
          res?.error === "TROP_DE_TENTATIVES"
            ? "Trop de tentatives, veuillez patienter 5 minutes."
            : "Identifiants incorrects. Vérifiez votre e-mail ou votre mot de passe."
        );
        return;
      }
      const session = await getSession();
      const role = (session?.user as { role?: string } | undefined)?.role;
      router.push(homeForRole(role));
      router.refresh();
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />
      <AuthScreen
        className="min-h-[calc(100vh-4.5rem)]"
        showHomeLink={false}
        title="Bon retour parmi nous"
        subtitle="Connectez-vous pour suivre vos projets et vos échanges."
        panelKicker="Connexion"
        panelTitle="Retrouvez vos projets et vos prochaines étapes."
        panelText={
          <span className="text-white">
            Suivez l&apos;avancement, consultez les documents partagés et préparez vos rencontres avec l&apos;équipe.
          </span>
        }
        footer={
          <p>
            Pas encore de compte ?{" "}
            <Link href="/inscription" className="font-semibold text-brand-turquoise hover:underline">Créer un compte</Link>
            <br />
            <Link href="/mot-de-passe-oublie" className="text-brand-turquoise hover:underline">Mot de passe oublié ?</Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthField label="E-mail">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" className={authInputClass} />
          </AuthField>
          <AuthField label="Mot de passe">
            <PasswordInput value={password} onChange={setPassword} />
          </AuthField>
          {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
          >
            {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep" aria-hidden />}
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>
      </AuthScreen>
    </>
  );
}
