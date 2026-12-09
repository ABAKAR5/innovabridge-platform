"use client";

import { useState } from "react";

type Field = { id: string; fieldName: string; fieldValue: string; visibility: string };
type Consent = { id: string; consentType: string; acceptedAt: Date };

export default function ProjectPrivacyForm({ project }: { project: { id: string; fields: Field[]; consents: Consent[] } }) {
  const [fields, setFields] = useState(project.fields);
  const [consents, setConsents] = useState({
    publication: project.consents.some((c) => c.consentType === "PUBLICATION"),
    weekly: project.consents.some((c) => c.consentType === "WEEKLY_PRESENTATION"),
  });
  const [msg, setMsg] = useState("");

  async function saveField(fieldId: string, visibility: string) {
    await fetch(`/api/projects/${project.id}/fields/${fieldId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility }),
    });
    setFields((prev) => prev.map((f) => (f.id === fieldId ? { ...f, visibility } : f)));
    setMsg("Enregistré.");
  }

  async function toggleConsent(type: "publication" | "weekly", value: boolean) {
    await fetch(`/api/projects/${project.id}/consents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, accepted: value }),
    });
    setConsents((prev) => ({ ...prev, [type]: value }));
    setMsg("Consentement mis à jour.");
  }

  return (
    <div className="space-y-6">
      <section>
        <h2 className="font-heading font-bold text-lg mb-3">Confidentialité champ par champ</h2>
        <div className="space-y-3">
          {fields.map((f) => (
            <div key={f.id} className="bg-brand-gray rounded-lg p-4 flex justify-between items-center gap-3 flex-wrap">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-brand-deep">{f.fieldName}</p>
                <p className="text-xs text-brand-deep/60 truncate">{f.fieldValue}</p>
              </div>
              <select
                value={f.visibility}
                onChange={(e) => saveField(f.id, e.target.value)}
                className="border border-brand-gray rounded-lg px-2 py-1 text-sm bg-white"
              >
                <option value="PRIVATE">Privé (équipe uniquement)</option>
                <option value="PARTNERS_ONLY">Partenaires validés</option>
                <option value="PUBLIC">Public</option>
              </select>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-heading font-bold text-lg mb-3">Consentements</h2>
        <label className="flex items-start gap-2 text-sm mb-2">
          <input type="checkbox" checked={consents.publication} onChange={(e) => toggleConsent("publication", e.target.checked)} className="mt-1" />
          <span>J'autorise la publication de ce projet dans le catalogue public (champs PUBLIC uniquement).</span>
        </label>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={consents.weekly} onChange={(e) => toggleConsent("weekly", e.target.checked)} className="mt-1" />
          <span>J'autorise la présentation publique lors d'un INNOVA BRIDGE WEEKLY.</span>
        </label>
      </section>

      {msg && <p className="text-green-700 text-sm">{msg}</p>}
    </div>
  );
}
