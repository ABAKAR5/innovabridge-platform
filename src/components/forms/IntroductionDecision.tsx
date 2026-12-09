"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function IntroductionDecision({ id }: { id: string }) {
  const router = useRouter();
  const [pending, setPending] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  async function decide(accept: boolean) {
    setPending(accept);
    setError("");

    try {
      const res = await fetch(`/api/introductions/${id}/decision`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accept }),
      });

      if (!res.ok) {
        setError("Action impossible. Réessayez.");
        setPending(null);
        return;
      }

      router.refresh();
    } catch {
      setError("Erreur réseau. Réessayez.");
      setPending(null);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => decide(true)}
          disabled={pending !== null}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-turquoise px-3 py-1.5 text-xs font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending === true && (
            <span
              className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden
            />
          )}
          Accepter
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          disabled={pending !== null}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending === false && (
            <span
              className="h-3 w-3 animate-spin rounded-full border-2 border-slate-200 border-t-slate-500"
              aria-hidden
            />
          )}
          Refuser
        </button>
      </div>
      {error && <p className="text-[10px] font-semibold text-red-600">{error}</p>}
    </div>
  );
}
