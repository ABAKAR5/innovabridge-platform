"use client";

import { useState } from "react";
import Link from "next/link";
import AuthScreen, { AuthField, PasswordInput } from "@/components/auth/AuthScreen";

export default function SetPasswordForm({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setStatus("error");
      setMessage("Lien incomplet. Demandez un nouveau lien de réinitialisation.");
      return;
    }
    if (password.length < 8) {
      setStatus("error");
      setMessage("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (password !== confirm) {
      setStatus("error");
      setMessage("Les deux mots de passe ne correspondent pas.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/auth/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setStatus("success");
      setMessage("Votre mot de passe est défini. Vous pouvez maintenant vous connecter.");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  return (
    <AuthScreen
      title="Définir mon mot de passe"
      subtitle="Choisissez un mot de passe pour accéder à votre espace porteur."
      panelKicker="Accès au compte"
      panelTitle="Votre espace vous attend."
      panelText="Suivez l'avancement de vos projets, consultez vos documents et répondez aux mises en relation."
      footer={
        <p>
          Déjà un mot de passe ?{" "}
          <Link href="/connexion" className="font-semibold text-brand-turquoise hover:underline">
            Se connecter
          </Link>
        </p>
      }
    >
      {status === "success" ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
          <Link
            href="/connexion"
            className="flex w-full items-center justify-center rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95"
          >
            Aller à la connexion
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthField label="Nouveau mot de passe (8 caractères minimum)">
            <PasswordInput value={password} onChange={setPassword} minLength={8} />
          </AuthField>
          <AuthField label="Confirmer le mot de passe">
            <PasswordInput value={confirm} onChange={setConfirm} minLength={8} />
          </AuthField>

          {status === "error" && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
          >
            {status === "loading" ? "Enregistrement…" : "Définir mon mot de passe"}
          </button>

          <p className="text-center text-xs text-slate-500">
            Lien expiré ?{" "}
            <Link href="/mot-de-passe-oublie" className="font-semibold text-brand-turquoise hover:underline">
              Demander un nouveau lien
            </Link>
          </p>
        </form>
      )}
    </AuthScreen>
  );
}
