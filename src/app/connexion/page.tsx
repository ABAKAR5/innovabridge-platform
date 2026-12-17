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
        showBrandMark={false}
        title="Bon retour parmi nous"
        subtitle="Connectez-vous pour retrouver vos projets, vos échanges et vos prochaines étapes."
        panelTitle="Vos projets, vos échanges, vos prochaines étapes."
        panelText="Un seul espace pour suivre l'avancement, retrouver les documents partagés et préparer les rencontres avec l'équipe."
        panelPoints={[
          "Suivez l'avancement de vos dossiers en temps réel",
          "Retrouvez les documents partagés par l'équipe",
          "Préparez vos prochaines rencontres et échéances",
        ]}
        footer={
          <p>
            Pas encore de compte ?{" "}
            <Link href="/inscription" className="font-semibold text-brand-turquoise hover:underline">
              Créer un compte
            </Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <AuthField label="Adresse e-mail">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              required
              autoComplete="email"
              autoFocus
              className={authInputClass}
            />
          </AuthField>

          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label htmlFor="login-password" className="text-sm font-semibold text-slate-700">
                Mot de passe
              </label>
              <Link
                href="/mot-de-passe-oublie"
                className="text-xs font-semibold text-brand-turquoise hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
            <PasswordInput
              id="login-password"
              value={password}
              onChange={setPassword}
              placeholder="Saisissez votre mot de passe"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                className="mt-0.5 h-4 w-4 shrink-0"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5" />
                <path d="M12 16h.01" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
          >
            {loading && (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
                aria-hidden
              />
            )}
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <rect x="4" y="10" width="16" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            Connexion sécurisée · vos données restent confidentielles
          </p>
        </form>
      </AuthScreen>
    </>
  );
}
