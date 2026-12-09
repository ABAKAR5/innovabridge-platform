"use client";

import Link from "next/link";
import { useState } from "react";

export default function OpportunityActions({ id, isPublished }: { id: string; isPublished: boolean }) {
  const [busy, setBusy] = useState(false);

  async function toggle() {
    setBusy(true);
    await fetch(`/api/admin/opportunites/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !isPublished }),
    });
    window.location.reload();
  }

  async function remove() {
    if (!window.confirm("Supprimer définitivement cette opportunité ?")) return;
    setBusy(true);
    await fetch(`/api/admin/opportunites/${id}`, { method: "DELETE" });
    window.location.reload();
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={toggle} disabled={busy} className="rounded-full bg-brand-turquoise px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60">
        {isPublished ? "Dépublier" : "Publier"}
      </button>
      <Link href={`/admin/opportunites?edit=${id}`} className="rounded-full border border-brand-deep px-3 py-1.5 text-xs font-bold text-brand-deep">
        Modifier
      </Link>
      <button onClick={remove} disabled={busy} className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 disabled:opacity-60">
        Supprimer
      </button>
    </div>
  );
}
