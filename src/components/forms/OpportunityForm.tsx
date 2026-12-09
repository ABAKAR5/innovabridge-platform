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

export default function OpportunityForm({ initial }: { initial?: Opportunity }) {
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

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-brand-gray bg-white p-4">
      <h2 className="font-heading font-bold text-brand-deep">{initial ? "Modifier l'opportunité" : "Nouvelle opportunité"}</h2>
      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Titre" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Opportunity["type"] })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
        {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>
      <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" required rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm">Date limite<input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
        <label className="text-sm">Lien externe<input value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://..." className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" /></label>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="accent-brand-turquoise" />Publier l'opportunité</label>
      <button disabled={loading} className="rounded-lg bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-deep disabled:opacity-60">
        {loading ? "..." : initial ? "Enregistrer" : "Créer"}
      </button>
      {msg && <p className="text-sm text-green-700">{msg}</p>}
    </form>
  );
}
