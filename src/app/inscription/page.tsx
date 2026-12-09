"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthScreen, { AuthField, PasswordInput, authInputClass } from "@/components/auth/AuthScreen";
import PublicIcon from "@/components/public/PublicIcon";

type Role = "FOUNDER" | "PARTNER";

const roles: { value: Role; label: string; description: string; icon: "compass" | "briefcase" }[] = [
  {
    value: "FOUNDER",
    label: "Porteur de projet",
    description: "Soumettre un projet et suivre son accompagnement.",
    icon: "compass",
  },
  {
    value: "PARTNER",
    label: "Partenaire / Institution",
    description: "Rejoindre le réseau et découvrir des projets qualifiés.",
    icon: "briefcase",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", phone: "", role: "FOUNDER" as Role });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setError("Veuillez accepter la politique de confidentialité.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Une erreur est survenue.");
      setSuccess(json.message || "Inscription réussie. Vérifiez votre e-mail.");
      setTimeout(() => router.push("/connexion"), 2200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreen
      title="Créer mon compte"
      subtitle="Rejoignez l'écosystème INNOVA BRIDGE."
      panelKicker="Inscription"
      panelTitle="Un compte, deux façons de rejoindre l'écosystème."
      panelText="Porteur de projet ou partenaire : choisissez votre rôle, nous vous orientons ensuite vers le bon espace."
      footer={
        <p>
          Déjà un compte ?{" "}
          <Link href="/connexion" className="font-semibold text-brand-turquoise hover:underline">
            Se connecter
          </Link>
        </p>
      }
    >
      <fieldset className="mb-6">
        <legend className="mb-2 block text-sm font-semibold text-slate-700">Je m'inscris comme</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {roles.map((role) => {
            const selected = form.role === role.value;
            return (
              <button
                key={role.value}
                type="button"
                onClick={() => setForm({ ...form, role: role.value })}
                aria-pressed={selected}
                className={`rounded-xl border p-3 text-left transition ${
                  selected
                    ? "border-brand-deep bg-brand-deep text-white shadow-sm"
                    : "border-[#CBD5E1] bg-white text-brand-deep hover:border-brand-turquoise"
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-bold">
                  <PublicIcon name={role.icon} className="h-4 w-4" />
                  {role.label}
                </span>
                <span className={`mt-1 block text-xs leading-snug ${selected ? "text-white/65" : "text-slate-500"}`}>
                  {role.description}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField label="Nom complet">
          <input
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
            className={authInputClass}
            autoComplete="name"
          />
        </AuthField>
        <AuthField label="E-mail">
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className={authInputClass}
            autoComplete="email"
          />
        </AuthField>
        <AuthField label="Téléphone / WhatsApp">
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
            inputMode="numeric"
            pattern="[0-9]*"
            className={authInputClass}
            autoComplete="tel"
          />
        </AuthField>
        <AuthField label="Mot de passe (8 caractères minimum)">
          <PasswordInput value={form.password} onChange={(v) => setForm({ ...form, password: v })} minLength={8} />
        </AuthField>
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 accent-brand-turquoise"
          />
          <span>
            J'accepte la{" "}
            <Link href="/legal/confidentialite" className="text-brand-turquoise hover:underline">
              politique de confidentialité
            </Link>{" "}
            et le traitement de mes données.
          </span>
        </label>
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">{success}</div>
        )}
        <button
          type="submit"
          disabled={loading || Boolean(success)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-yellow px-5 py-3 font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {loading && (
            <span
              aria-hidden
              className="h-4 w-4 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
            />
          )}
          {loading ? "Création en cours..." : success ? "Redirection..." : "Créer mon compte"}
        </button>
      </form>
    </AuthScreen>
  );
}
