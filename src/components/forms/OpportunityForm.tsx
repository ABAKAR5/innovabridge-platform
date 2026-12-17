"use client";

import { useState } from "react";

type Opportunity = {
  id: string;
  title: string;
  type: "CALL_FOR_PROJECTS" | "CONTEST" | "TRAINING" | "OTHER";
  description: string;
  deadline: string | null;
  link: string | null;
  isPublished: boolean;
};

const types = [
  { value: "CALL_FOR_PROJECTS", label: "Appel à projets" },
  { value: "CONTEST", label: "Concours" },
  { value: "TRAINING", label: "Formation" },
  { value: "OTHER", label: "Autre" },
] as const;

const empty = { title: "", type: "CALL_FOR_PROJECTS" as Opportunity["type"], description: "", deadline: "", link: "", isPublished: false };

const FIELD_CLASS =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20";

export default function OpportunityForm({ initial }: { initial?: Opportunity }) {
  const [open, setOpen] = useState(Boolean(initial));
  const [form, setForm] = useState({
    title: initial?.title || empty.title,
    type: (initial?.type || empty.type) as Opportunity["type"],
    description: initial?.description || empty.description,
    deadline: initial?.deadline?.slice(0, 10) || "",
    link: initial?.link || "",
    isPublished: initial?.isPublished || false,
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const url = initial ? `/api/admin/opportunites/${initial.id}` : "/api/admin/opportunites";
    const method = initial ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, deadline: form.deadline || null, link: form.link || null }),
    });
    const json = await res.json();
    setLoading(false);
    setMsg(res.ok ? (initial ? "Opportunité mise à jour." : "Opportunité créée.") : json.error || "Erreur");
    if (res.ok) window.location.reload();
  }

  if (!open) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-3.5">
        <div>
          <p className="text-sm font-semibold text-brand-deep">Publier une opportunité</p>
          <p className="text-xs text-slate-500">
            Appel à projets, concours, formation ou autre actualité à partager.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-deep shadow-sm transition hover:brightness-95"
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
          Nouvelle opportunité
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
          <h2 className="font-heading text-sm font-bold text-brand-deep">
            {initial ? "Modifier l'opportunité" : "Nouvelle opportunité"}
          </h2>
          <p className="text-xs text-slate-500">
            {initial
              ? "Mettez à jour les informations puis enregistrez."
              : "Renseignez les informations principales avant publication."}
          </p>
        </div>
        {!initial && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Annuler
          </button>
        )}
      </div>

      <label className="block text-xs font-semibold text-slate-600">
        Titre
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Ex. Appel à projets jeunesse 2027"
          required
          className={FIELD_CLASS}
        />
      </label>

      <label className="block text-xs font-semibold text-slate-600">
        Type d&apos;opportunité
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value as Opportunity["type"] })}
          className={FIELD_CLASS}
        >
          {types.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-xs font-semibold text-slate-600">
        Description
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Objectif, publics concernés, modalités de candidature…"
          required
          rows={4}
          className={FIELD_CLASS}
        />
      </label>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-600">
          Date limite <span className="font-normal text-slate-400">(optionnelle)</span>
          <input
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className={FIELD_CLASS}
          />
        </label>
        <label className="block text-xs font-semibold text-slate-600">
          Lien externe <span className="font-normal text-slate-400">(optionnel)</span>
          <input
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="https://..."
            className={FIELD_CLASS}
          />
        </label>
      </div>

      <label className="flex items-center gap-2 text-sm text-brand-deep">
        <input
          type="checkbox"
          checked={form.isPublished}
          onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
          className="accent-brand-turquoise"
        />
        Publier immédiatement sur le site public
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {loading && (
            <span
              aria-hidden
              className="h-3 w-3 animate-spin rounded-full border-2 border-brand-deep/30 border-t-brand-deep"
            />
          )}
          {loading ? "Enregistrement…" : initial ? "Enregistrer les modifications" : "Créer l'opportunité"}
        </button>
        {msg && (
          <p className={`text-xs font-semibold ${msg.includes("créée") || msg.includes("jour") ? "text-brand-turquoise" : "text-red-600"}`}>
            {msg}
          </p>
        )}
      </div>
    </form>
  );
}
