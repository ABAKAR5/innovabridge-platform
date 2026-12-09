"use client";

import { useState } from "react";

type Reg = { id: string; fullName: string; phone: string; email: string; profileType: string; attended: boolean; createdAt: string };

export default function AttendanceList({ registrations }: { registrations: Reg[] }) {
  const [items, setItems] = useState(registrations);

  async function toggle(reg: Reg) {
    const next = !reg.attended;
    setItems((prev) => prev.map((r) => (r.id === reg.id ? { ...r, attended: next } : r)));
    await fetch(`/api/admin/inscrits/${reg.id}/presence`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ attended: next }),
    });
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-brand-gray bg-white">
      <table className="w-full min-w-[700px] text-sm">
        <thead className="bg-brand-gray text-left text-slate-600">
          <tr><th className="p-3">Nom complet</th><th className="p-3">Téléphone</th><th className="p-3">Email</th><th className="p-3">Profil</th><th className="p-3">Inscription</th><th className="p-3">Présent</th></tr>
        </thead>
        <tbody>
          {items.map((r) => (
            <tr key={r.id} className="border-t border-brand-gray">
              <td className="p-3 font-semibold">{r.fullName}</td>
              <td className="p-3">{r.phone}</td>
              <td className="p-3">{r.email}</td>
              <td className="p-3">{r.profileType}</td>
              <td className="p-3">{new Date(r.createdAt).toLocaleDateString("fr-FR")}</td>
              <td className="p-3">
                <label className="flex items-center gap-2 font-semibold text-brand-turquoise">
                  <input type="checkbox" checked={r.attended} onChange={() => toggle(r)} className="h-5 w-5 accent-brand-turquoise" />
                  {r.attended ? "Présent" : "Absent"}
                </label>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">Aucun inscrit.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
