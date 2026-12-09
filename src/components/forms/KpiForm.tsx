"use client";

import { useState } from "react";

type Kpi = { id: string; partnerships: number; fundedProjects: number; jobsCreated: number; proofNote: string | null } | null;

export default function KpiForm({ kpi }: { kpi: Kpi }) {
  const [form, setForm] = useState({
    partnerships: kpi?.partnerships || 0,
    fundedProjects: kpi?.fundedProjects || 0,
    jobsCreated: kpi?.jobsCreated || 0,
    proofNote: kpi?.proofNote || "",
  });
  const [msg, setMsg] = useState("");

  async function save() {
    const res = await fetch("/api/admin/kpi", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setMsg(res.ok ? "Enregistré avec sa note de preuve interne." : "Erreur");
  }

  return (
    <div className="bg-brand-gray rounded-xl p-4 space-y-3">
      <p className="text-xs text-slate-500">Ces chiffres ne sont affichés publiquement que s'ils sont supérieurs à zéro et accompagnés d'une note de preuve vérifiable en interne.</p>
      <div>
        <label className="block text-sm font-semibold mb-1">Partenariats conclus</label>
        <input type="number" min={0} value={form.partnerships} onChange={(e) => setForm({ ...form, partnerships: Number(e.target.value) })} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Projets financés</label>
        <input type="number" min={0} value={form.fundedProjects} onChange={(e) => setForm({ ...form, fundedProjects: Number(e.target.value) })} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Emplois générés</label>
        <input type="number" min={0} value={form.jobsCreated} onChange={(e) => setForm({ ...form, jobsCreated: Number(e.target.value) })} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-1">Note de preuve interne</label>
        <textarea rows={3} value={form.proofNote} onChange={(e) => setForm({ ...form, proofNote: e.target.value })} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      </div>
      <button onClick={save} className="bg-brand-yellow text-brand-deep font-bold px-4 py-2 rounded-full text-sm">Enregistrer</button>
      {msg && <p className="text-green-700 text-sm">{msg}</p>}
    </div>
  );
}
