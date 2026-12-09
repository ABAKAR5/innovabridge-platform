"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function IntroductionForm({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/introductions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId, reason }),
    });
    const json = await res.json();
    setMsg(res.ok ? "Demande envoyée." : json.error || "Erreur");
    if (res.ok) setTimeout(() => router.push("/partenaire"), 1500);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold mb-1">Motif de la demande *</label>
        <textarea value={reason} onChange={(e) => setReason(e.target.value)} required rows={4} className="w-full border border-brand-gray rounded-lg px-3 py-2 bg-white" />
      </div>
      <button type="submit" className="bg-brand-yellow text-brand-deep font-bold px-6 py-2 rounded-full">Envoyer la demande</button>
      {msg && <p className="text-green-700 text-sm">{msg}</p>}
    </form>
  );
}
