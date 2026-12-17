"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { roleLabel } from "@/lib/roles";

const ROLE_OPTIONS = ["VISITOR", "FOUNDER", "PARTNER", "ADMIN"] as const;

const FIELD_CLASS =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20";

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  role: "VISITOR",
};

export default function CreateUserForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [notice, setNotice] = useState("");

  function start() {
    setMsg(null);
    setNotice("");
    setOpen(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/utilisateurs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim() || null,
          password: form.password,
          role: form.role,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Création impossible.");

      setNotice(`Compte créé pour ${form.fullName.trim()}.`);
      setForm(EMPTY);
      setOpen(false);
      router.refresh();
    } catch (err) {
      setMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Création impossible.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (!open) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3.5">
        <div>
          <p className="text-sm font-semibold text-brand-deep">Ajouter un compte</p>
          <p className="text-xs text-slate-500">
            Créez un accès visiteur, porteur, partenaire ou administrateur.
          </p>
          {notice && <p className="mt-1 text-xs font-semibold text-brand-turquoise">{notice}</p>}
        </div>
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-turquoise"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-3.5 w-3.5"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nouvel utilisateur
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-heading text-sm font-bold text-brand-deep">Créer un utilisateur</h2>
          <p className="text-xs text-slate-500">
            Le compte pourra se connecter immédiatement avec ce mot de passe.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Annuler
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-600">
          Nom complet
          <input
            required
            minLength={2}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Ex. Aïcha Mahamat"
            className={FIELD_CLASS}
          />
        </label>

        <label className="block text-xs font-semibold text-slate-600">
          Adresse e-mail
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="nom@exemple.com"
            autoComplete="off"
            className={FIELD_CLASS}
          />
        </label>

        <label className="block text-xs font-semibold text-slate-600">
          Téléphone <span className="font-normal text-slate-400">(optionnel)</span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+235 ..."
            className={FIELD_CLASS}
          />
        </label>

        <label className="block text-xs font-semibold text-slate-600">
          Rôle
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className={FIELD_CLASS}
          >
            {ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {roleLabel(role)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-xs font-semibold text-slate-600 md:max-w-sm">
        Mot de passe initial
        <input
          required
          type="password"
          minLength={8}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          autoComplete="new-password"
          placeholder="8 caractères minimum"
          className={FIELD_CLASS}
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {saving && (
            <span
              aria-hidden
              className="h-3 w-3 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
            />
          )}
          {saving ? "Création…" : "Créer le compte"}
        </button>

        {msg && (
          <p role="alert" className="text-xs font-semibold text-red-600">
            {msg.text}
          </p>
        )}
      </div>
    </form>
  );
}
