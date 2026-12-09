"use client";

import { useState } from "react";

const statuses = ["RECEIVED", "EVALUATION", "ORIENTED", "ACCOMPANIED", "INTRODUCED", "PRESENTED", "FOLLOWUP", "CLOSED"];
const poles = ["INCUBATION", "INVEST", "PARTNERS", "LAB", "ACADEMY", "EVENTS"];

type Props = {
  project: {
    id: string;
    status: string;
    assignedPole: string | null;
    assignedStaffId: string | null;
    internalNotes: string | null;
    hasPublicationConsent: boolean;
    isPublished: boolean;
  };
  staff: { id: string; fullName: string; role: string }[];
};

export default function ProjectAdminForm({ project, staff }: Props) {
  const [form, setForm] = useState({
    status: project.status,
    assignedPole: project.assignedPole || "",
    assignedStaffId: project.assignedStaffId || "",
    internalNotes: project.internalNotes || "",
    isPublished: project.isPublished,
    message: "",
  });
  const [msg, setMsg] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const json = await res.json();
    setMsg(res.ok ? "Modifications enregistrées et tracées dans le journal d'audit." : json.error || "Erreur");
  }

  return (
    <form onSubmit={save} className="space-y-4 rounded-xl border border-brand-gray bg-white p-5">
      <h2 className="font-heading font-bold text-brand-deep">Gestion du projet</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm font-semibold text-slate-700">Statut
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal">
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">Pôle attribué
          <select value={form.assignedPole} onChange={(e) => setForm({ ...form, assignedPole: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal">
            <option value="">—</option>
            {poles.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-700">Responsable interne
          <select value={form.assignedStaffId} onChange={(e) => setForm({ ...form, assignedStaffId: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal">
            <option value="">—</option>
            {staff.map((s) => <option key={s.id} value={s.id}>{s.fullName} ({s.role})</option>)}
          </select>
        </label>
      </div>

      <label className="block text-sm font-semibold text-slate-700">Message au porteur (optionnel)
        <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" />
      </label>

      <label className="block text-sm font-semibold text-slate-700">Notes internes privées — invisibles du porteur et des partenaires
        <textarea value={form.internalNotes} onChange={(e) => setForm({ ...form, internalNotes: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-brand-yellow bg-yellow-50 px-3 py-2 font-normal" />
      </label>

      <label className={`flex items-center gap-2 text-sm ${project.hasPublicationConsent ? "" : "opacity-60"}`}>
        <input
          type="checkbox"
          checked={form.isPublished && project.hasPublicationConsent}
          disabled={!project.hasPublicationConsent}
          onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
          className="accent-brand-turquoise"
        />
        Publier dans le catalogue public
      </label>
      {!project.hasPublicationConsent && <p className="text-xs text-red-600">Publication bloquée : le porteur n'a pas encore donné son consentement explicite.</p>}

      <div className="flex items-center gap-3">
        <button type="submit" className="rounded-lg bg-brand-yellow px-5 py-2 text-sm font-bold text-brand-deep">Enregistrer</button>
        {msg && <p className="text-sm text-green-700">{msg}</p>}
      </div>
    </form>
  );
}
