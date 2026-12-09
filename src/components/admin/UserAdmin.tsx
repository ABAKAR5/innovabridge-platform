"use client";

import { useState } from "react";

type User = { id: string; fullName: string; email: string; role: string; isActive: boolean; createdAt: string };

export default function UserAdmin({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");
  const filtered = users.filter((u) => `${u.fullName} ${u.email}`.toLowerCase().includes(query.toLowerCase()));

  async function patch(id: string, data: unknown) {
    await fetch(`/api/admin/utilisateurs/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    window.location.reload();
  }

  return (
    <div className="rounded-xl border border-brand-gray bg-white p-4">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un utilisateur" className="mb-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <div className="space-y-2">
        {filtered.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-brand-gray p-3 text-sm">
            <div>
              <p className="font-semibold text-brand-deep">{u.fullName}</p>
              <p className="text-xs text-slate-500">{u.email} — {new Date(u.createdAt).toLocaleDateString("fr-FR")}</p>
            </div>
            <div className="flex items-center gap-2">
              <select value={u.role} onChange={(e) => patch(u.id, { role: e.target.value })} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs">
                {["VISITOR", "FOUNDER", "PARTNER", "ADMIN"].map((r) => <option key={r}>{r}</option>)}
              </select>
              <button onClick={() => patch(u.id, { isActive: !u.isActive })} className={`rounded-full px-3 py-1 text-xs font-bold ${u.isActive ? "bg-brand-turquoise/10 text-brand-turquoise" : "bg-red-100 text-red-600"}`}>
                {u.isActive ? "Actif" : "Désactivé"}
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-sm text-slate-500">Aucun utilisateur.</p>}
      </div>
    </div>
  );
}
