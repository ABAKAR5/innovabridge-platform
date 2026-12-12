"use client";

import { useState } from "react";
import Link from "next/link";

const types = [
  { value: "CALL_FOR_PROJECTS", label: "Appel à projets" },
  { value: "CONTEST", label: "Concours" },
  { value: "TRAINING", label: "Formation" },
  { value: "OTHER", label: "Autre" },
] as const;

const fieldClass =
  "w-full rounded-xl border border-brand-deep/10 bg-white px-3.5 py-2.5 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15";

export default function OpportunityProposalForm() {
  const [form, setForm] = useState({
    title: "",
    type: "CALL_FOR_PROJECTS" as (typeof types)[number]["value"],
    description: "",
    deadline: "",
    link: "",
    submittedByName: "",
    submittedByContact: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/opportunities/propose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          deadline: form.deadline || null,
          link: form.link || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setStatus("success");
      setMessage("Merci ! Votre proposition a bien été transmise à l'équipe INNOVA BRIDGE.");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 px-6 py-12 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h2 className="mt-4 font-heading text-xl font-bold text-green-900">Proposition envoyée</h2>
        <p className="mt-2 max-w-md text-sm text-green-700">{message}</p>
        <p className="mt-1 max-w-md text-xs text-green-700/70">
          L&apos;équipe vérifie les informations avant de publier l&apos;opportunité sur le site.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/opportunites" className="rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-turquoise">
            Voir les opportunités
          </Link>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setForm({
                title: "",
                type: "CALL_FOR_PROJECTS",
                description: "",
                deadline: "",
                link: "",
                submittedByName: "",
                submittedByContact: "",
              });
            }}
            className="rounded-full border border-green-300 bg-white px-5 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-100"
          >
            Proposer une autre opportunité
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-brand-deep/10 bg-white p-5 shadow-sm sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Titre de l&apos;opportunité <span className="text-brand-turquoise">*</span>
          </span>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            placeholder="Ex. Appel à projets jeunesse 2027"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Type <span className="text-brand-turquoise">*</span>
          </span>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as typeof form.type })}
            className={fieldClass}
          >
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Date limite</span>
          <input
            type="date"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            className={fieldClass}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Description <span className="text-brand-turquoise">*</span>
          </span>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            rows={5}
            placeholder="Décrivez l'opportunité, les publics concernés et les conditions de candidature."
            className={fieldClass}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Lien externe</span>
          <input
            type="url"
            value={form.link}
            onChange={(e) => setForm({ ...form, link: e.target.value })}
            placeholder="https://…"
            className={fieldClass}
          />
          <span className="mt-1 block text-xs text-brand-deep/40">
            Lien vers l&apos;annonce officielle ou le formulaire de candidature (optionnel).
          </span>
        </label>
      </div>

      <div className="border-t border-brand-deep/5 pt-5">
        <h3 className="font-heading text-base font-bold text-brand-deep">Vos coordonnées</h3>
        <p className="mt-1 text-xs text-brand-deep/50">
          Elles servent uniquement à l&apos;équipe pour vérifier la proposition. Elles ne seront pas publiées.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              Votre nom <span className="text-brand-turquoise">*</span>
            </span>
            <input
              value={form.submittedByName}
              onChange={(e) => setForm({ ...form, submittedByName: e.target.value })}
              required
              className={fieldClass}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              E-mail ou téléphone <span className="text-brand-turquoise">*</span>
            </span>
            <input
              value={form.submittedByContact}
              onChange={(e) => setForm({ ...form, submittedByContact: e.target.value })}
              required
              className={fieldClass}
            />
          </label>
        </div>
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {message}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-brand-deep/5 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-brand-deep/40">
          La proposition sera étudiée avant publication. Elle n&apos;apparaît pas immédiatement sur le site.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {status === "loading" ? "Envoi…" : "Proposer cette opportunité"}
        </button>
      </div>
    </form>
  );
}
