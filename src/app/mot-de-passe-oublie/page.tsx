"use client";

import { useState } from "react";
import Link from "next/link";
import AuthScreen, { AuthField, authInputClass } from "@/components/auth/AuthScreen";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [devUrl, setDevUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setSent(true);
      setDevUrl(json.devUrl || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen
      title="Mot de passe oublié ?"
      subtitle="Saisissez votre e-mail pour recevoir un lien de réinitialisation."
      panelKicker="Accès au compte"
      panelTitle="Un accès simple, sécurisé, sans détour."
      panelText="Recevez un lien de réinitialisation et retrouvez votre espace, vos projets et vos échanges."
      footer={<Link href="/connexion" className="font-semibold text-brand-turquoise hover:underline">← Retour à la connexion</Link>}
    >
      {sent ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé.
          </div>

          {devUrl && (
            <div className="rounded-lg border border-brand-turquoise/30 bg-brand-turquoise/5 p-4 text-sm text-brand-deep">
              <p className="font-semibold">Lien de test (développement)</p>
              <p className="mt-1 text-xs text-slate-600">
                Aucun SMTP n&apos;est configuré localement. Utilisez ce lien pour définir le mot de passe :
              </p>
              <Link href={devUrl} className="mt-2 inline-block break-all font-semibold text-brand-turquoise hover:underline">
                {devUrl}
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setSent(false);
              setDevUrl("");
            }}
            className="w-full rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Utiliser une autre adresse
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthField label="E-mail">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={authInputClass}
              autoComplete="email"
            />
          </AuthField>

          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
          >
            {loading ? "Envoi…" : "Envoyer le lien"}
          </button>
        </form>
      )}
    </AuthScreen>
  );
}
