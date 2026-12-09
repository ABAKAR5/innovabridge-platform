"use client";

import { useState } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthScreen, { AuthField, PasswordInput, authInputClass } from "@/components/auth/AuthScreen";
import { homeForRole } from "@/lib/roles";

export default function AdminLoginPage() {
  const router = useRouter();
  const params = useSearchParams();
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
      const callbackUrl = params.get("callbackUrl");

      // Only an admin may be sent back to a protected admin page. Everyone
      // else lands on their own role home, never on a crossed space.
      if (
        role === "ADMIN" &&
        callbackUrl &&
        (callbackUrl === "/admin" || callbackUrl.startsWith("/admin/")) &&
        !callbackUrl.startsWith("/admin/login")
      ) {
        router.push(callbackUrl);
      } else {
        router.push(homeForRole(role));
      }
      router.refresh();
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen
      title="Connexion administration"
      subtitle="Accédez à la gestion de la plateforme INNOVA BRIDGE."
      badge="Espace Administration — Accès restreint"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField label="E-mail">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" className={authInputClass} />
        </AuthField>
        <AuthField label="Mot de passe">
          <PasswordInput value={password} onChange={setPassword} />
        </AuthField>
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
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
  );
}
