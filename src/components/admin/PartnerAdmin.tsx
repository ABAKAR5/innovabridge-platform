"use client";

import { useState } from "react";

type Org = { id: string; name: string; type: string; email: string; isValidated: boolean; displayConsent: boolean };
type Intro = { id: string; projectTitle: string; orgName: string; status: string; reason: string; rejectionReason: string; createdAt: string };

export default function PartnerAdmin({ tab, orgs, intros }: { tab: "organisations" | "introductions"; orgs: Org[]; intros: Intro[] }) {
  const [filter, setFilter] = useState("ALL");
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  async function patch(url: string, body: unknown) {
    await fetch(url, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    window.location.reload();
  }

  if (tab === "introductions") {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-brand-yellow bg-yellow-50 p-4 text-sm text-brand-deep">
          <strong>Règle de confidentialité :</strong> les coordonnées du porteur ne sont révélées au partenaire qu'après approbation admin ET acceptation du porteur (<code>ACCEPTED_BY_FOUNDER</code>).
        </div>
        {intros.map((i) => (
          <div key={i.id} className="rounded-xl border border-brand-gray bg-white p-4">
            <p className="font-heading font-bold text-brand-deep">{i.projectTitle}</p>
            <p className="text-sm text-slate-600">{i.orgName} — <span className="font-semibold text-brand-turquoise">{i.status}</span> — {new Date(i.createdAt).toLocaleDateString("fr-FR")}</p>
            {i.reason && <p className="mt-2 rounded-lg bg-brand-gray p-2 text-sm">Motif : {i.reason}</p>}
            {i.rejectionReason && <p className="mt-2 text-sm text-red-600">Motif du rejet : {i.rejectionReason}</p>}
            {i.status === "REQUESTED" && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => patch(`/api/admin/introductions/${i.id}`, { status: "APPROVED_BY_ADMIN" })} className="rounded-full bg-brand-turquoise px-4 py-2 text-xs font-bold text-white">Approuver et transmettre au porteur</button>
                <button onClick={() => setRejecting(i.id)} className="rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600">Rejeter</button>
                {rejecting === i.id && (
                  <div className="flex w-full gap-2">
                    <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Motif du rejet" className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                    <button onClick={() => patch(`/api/admin/introductions/${i.id}`, { status: "REJECTED", rejectionReason: reason })} className="rounded-lg bg-red-500 px-3 py-2 text-sm font-bold text-white">Confirmer</button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {intros.length === 0 && <p className="text-sm text-slate-500">Aucune demande.</p>}
      </div>
    );
  }

  const filtered = orgs.filter((o) => filter === "ALL" || (filter === "PENDING" ? !o.isValidated : o.isValidated));
  return (
    <div className="space-y-4">
      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
        <option value="ALL">Tous</option><option value="PENDING">En attente</option><option value="VALIDATED">Validés</option>
      </select>
      {filtered.map((o) => (
        <div key={o.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-gray bg-white p-4">
          <div>
            <p className="font-heading font-bold text-brand-deep">{o.name}</p>
            <p className="text-xs text-slate-500">{o.type} — {o.email} — {o.isValidated ? "Validé" : "En attente"}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <label className="flex items-center gap-1"><input type="checkbox" checked={o.displayConsent} onChange={(e) => patch(`/api/admin/partenaires/${o.id}`, { displayConsent: e.target.checked })} className="accent-brand-turquoise" />Afficher le nom/logo publiquement</label>
            {!o.isValidated && <button onClick={() => patch(`/api/admin/partenaires/${o.id}/validate`, {})} className="rounded-full bg-brand-turquoise px-4 py-2 text-xs font-bold text-white">Valider l'organisation</button>}
          </div>
        </div>
      ))}
      {filtered.length === 0 && <p className="text-sm text-slate-500">Aucune organisation.</p>}
    </div>
  );
}
