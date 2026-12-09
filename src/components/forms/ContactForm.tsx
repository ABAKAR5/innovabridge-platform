"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-brand-deep/10 bg-white px-3.5 py-2.5 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setStatus("success");
      setMessage("Message envoyé. Nous vous répondrons rapidement.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h3 className="mt-4 font-heading text-lg font-bold text-green-800">Message bien reçu.</h3>
        <p className="mt-1 max-w-sm text-sm text-green-700">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-100"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Nom complet *</span>
          <input id="senderName" name="senderName" required autoComplete="name" placeholder="Votre nom" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Téléphone ou e-mail *</span>
          <input id="senderContact" name="senderContact" required autoComplete="email" placeholder="Comment vous joindre" className={inputClass} />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Sujet *</span>
        <input id="subject" name="subject" required placeholder="Projet, partenariat, presse…" className={inputClass} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Message *</span>
        <textarea
          id="content"
          name="content"
          required
          rows={6}
          placeholder="Dites-nous ce qui vous amène. Plus le message est précis, plus notre réponse sera utile."
          className={inputClass}
        />
      </label>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {message}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-brand-deep/5 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-brand-deep/40">Les champs marqués * sont obligatoires.</p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {status === "loading" ? "Envoi en cours…" : "Envoyer le message"}
          {status !== "loading" && (
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
