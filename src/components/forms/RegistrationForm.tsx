"use client";

import { useState } from "react";

const profiles = ["Porteur de projet", "Étudiant", "Entrepreneur", "Investisseur", "Partenaire", "Institution", "Autre"];

export default function RegistrationForm({ eventTitle }: { eventTitle?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/weekly/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setStatus("success");
      setMessage("Inscription enregistrée. À bientôt au WEEKLY !");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-turquoise/10 text-brand-turquoise">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h3 className="mt-4 font-heading text-xl font-bold text-brand-deep">Votre place est réservée</h3>
        <p className="mt-2 max-w-sm text-sm text-brand-deep/70">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-5 text-sm font-semibold text-brand-turquoise hover:underline"
        >
          Inscrire une autre personne
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {eventTitle && (
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-deep/5 px-3 py-1 text-xs font-semibold text-brand-deep/70">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-turquoise" />
          Inscription · {eventTitle}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-deep/60" htmlFor="fullName">Nom complet *</label>
          <input id="fullName" name="fullName" required autoComplete="name" placeholder="Votre nom et prénom" className="w-full rounded-xl border border-brand-deep/10 bg-white px-4 py-3 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-4 focus:ring-brand-turquoise/10" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-deep/60" htmlFor="phone">Téléphone / WhatsApp *</label>
          <input id="phone" name="phone" required autoComplete="tel" inputMode="numeric" pattern="[0-9]*" placeholder="235 …" onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); }} className="w-full rounded-xl border border-brand-deep/10 bg-white px-4 py-3 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-4 focus:ring-brand-turquoise/10" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-deep/60" htmlFor="email">E-mail <span className="font-medium normal-case tracking-normal text-brand-deep/40">(facultatif)</span></label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" className="w-full rounded-xl border border-brand-deep/10 bg-white px-4 py-3 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-4 focus:ring-brand-turquoise/10" />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-brand-deep/60" htmlFor="profileType">Votre profil *</label>
          <select id="profileType" name="profileType" required className="w-full rounded-xl border border-brand-deep/10 bg-white px-4 py-3 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-4 focus:ring-brand-turquoise/10">
            {profiles.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep shadow-sm transition hover:-translate-y-0.5 hover:shadow-md disabled:translate-y-0 disabled:opacity-60"
      >
        {status === "loading" ? "Envoi en cours…" : "Réserver ma place gratuitement"}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-brand-deep/50">
        Gratuit. Vos coordonnées servent uniquement à confirmer votre place et ne sont jamais partagées.
      </p>

      {status === "error" && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p>}
    </form>
  );
}
