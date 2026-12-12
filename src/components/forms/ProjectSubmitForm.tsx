"use client";

import { useState } from "react";
import Link from "next/link";

const domains = ["Numérique", "Agriculture", "Santé", "Éducation", "Énergie", "Commerce", "Autre"];
const stages = [
  { value: "IDEA", label: "Idée" },
  { value: "PROTOTYPE", label: "Prototype" },
  { value: "IN_PROGRESS", label: "Activité en cours" },
];
const needs = [
  { value: "ADVICE", label: "Conseil" },
  { value: "PARTNER", label: "Partenaire" },
  { value: "FUNDING", label: "Financement" },
  { value: "TRAINING", label: "Formation" },
];

const fieldClass =
  "w-full rounded-xl border border-brand-deep/10 bg-white px-3.5 py-2.5 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/30 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15";

export default function ProjectSubmitForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [activationUrl, setActivationUrl] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    // The native input already contributes its files; re-append the state list once
    // so the request never carries duplicate copies of the same document.
    fd.delete("files");
    files.forEach((f) => fd.append("files", f));

    // consent checks
    const consentData = fd.get("consentData");
    if (!consentData) {
      setStatus("error");
      setMessage("Vous devez accepter le traitement de vos données.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/projects/submit", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Erreur");
      setStatus("success");
      setMessage("Projet soumis avec succès. Nous vous recontacterons.");
      setActivationUrl(json.activationUrl || "");
      form.reset();
      setFiles([]);
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Erreur inconnue");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 px-6 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
          <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
        <h2 className="mt-4 font-heading text-xl font-bold text-green-900">Votre projet est bien reçu.</h2>
        <p className="mt-2 max-w-sm text-sm text-green-700">{message}</p>
        <p className="mt-1 max-w-sm text-xs text-green-700/70">
          Vous recevrez une réponse. Aucun financement n'est garanti à ce stade.
        </p>

        <div className="mt-5 w-full max-w-md rounded-xl border border-green-200 bg-white p-4 text-left">
          <p className="text-sm font-bold text-green-900">Suivez votre projet dans votre espace</p>
          <p className="mt-1 text-xs leading-relaxed text-green-800/80">
            {activationUrl
              ? "Un compte porteur a été créé avec votre e-mail. Définissez votre mot de passe pour accéder à votre tableau de bord, suivre l'avancement et consulter vos documents."
              : "Un compte existe déjà avec cet e-mail. Connectez-vous pour retrouver votre projet dans votre espace porteur."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {activationUrl ? (
              <Link
                href={activationUrl}
                className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-turquoise"
              >
                Activer mon compte
              </Link>
            ) : (
              <Link
                href="/connexion"
                className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2 text-xs font-bold text-white transition hover:bg-brand-turquoise"
              >
                Aller à la connexion
              </Link>
            )}
            {activationUrl && (
              <Link
                href="/connexion"
                className="inline-flex items-center gap-2 rounded-full border border-green-300 px-4 py-2 text-xs font-semibold text-green-800 transition hover:bg-green-100"
              >
                J&apos;ai déjà un mot de passe
              </Link>
            )}
          </div>
          {activationUrl && (
            <p className="mt-2 break-all text-[11px] text-slate-400">
              Lien d&apos;activation affiché une seule fois : {activationUrl}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-300 bg-white px-5 py-2.5 text-sm font-semibold text-green-800 transition hover:bg-green-100"
        >
          Soumettre un autre projet
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" encType="multipart/form-data">
      {/* Contact */}
      <fieldset className="space-y-4">
        <legend className="mb-1 flex items-center gap-2 font-heading text-lg font-bold text-brand-deep">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-[11px] font-bold text-white">1</span>
          Votre contact
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              Nom complet <span className="text-brand-turquoise">*</span>
            </span>
            <input id="ownerName" name="ownerName" required autoComplete="name" placeholder="Prénom et nom" className={fieldClass} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              E-mail <span className="text-brand-turquoise">*</span>
            </span>
            <input id="ownerEmail" name="ownerEmail" type="email" required autoComplete="email" placeholder="vous@exemple.com" className={fieldClass} />
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">Téléphone / WhatsApp</span>
          <input id="ownerPhone" name="ownerPhone" autoComplete="tel" inputMode="numeric" pattern="[0-9]*" placeholder="235 …" onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ""); }} className={fieldClass} />
          <span className="mt-1 block text-xs text-brand-deep/40">Utile pour vous joindre rapidement si besoin.</span>
        </label>
      </fieldset>

      <div className="border-t border-brand-deep/5" />

      {/* Project */}
      <fieldset className="space-y-4">
        <legend className="mb-1 flex items-center gap-2 font-heading text-lg font-bold text-brand-deep">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-[11px] font-bold text-white">2</span>
          Votre projet
        </legend>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Nom du projet <span className="text-brand-turquoise">*</span>
          </span>
          <input id="title" name="title" required placeholder="Le nom que vous lui donnez aujourd'hui" className={fieldClass} />
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              Domaine <span className="text-brand-turquoise">*</span>
            </span>
            <select id="domain" name="domain" required className={fieldClass}>
              {domains.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              Stade <span className="text-brand-turquoise">*</span>
            </span>
            <select id="stage" name="stage" required className={fieldClass}>
              {stages.map((stage) => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
              Besoin principal <span className="text-brand-turquoise">*</span>
            </span>
            <select id="mainNeed" name="mainNeed" required className={fieldClass}>
              {needs.map((need) => (
                <option key={need.value} value={need.value}>
                  {need.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <div className="border-t border-brand-deep/5" />

      {/* Substance */}
      <fieldset className="space-y-4">
        <legend className="mb-1 flex items-center gap-2 font-heading text-lg font-bold text-brand-deep">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-[11px] font-bold text-white">3</span>
          Le fond du projet
        </legend>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Quel problème résolvez-vous ? <span className="text-brand-turquoise">*</span>
          </span>
          <textarea
            id="problem"
            name="problem"
            required
            rows={4}
            placeholder="Le besoin concret, les personnes concernées, ce qui ne fonctionne pas aujourd'hui."
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-brand-deep">
            Quelle est votre solution ? <span className="text-brand-turquoise">*</span>
          </span>
          <textarea
            id="solution"
            name="solution"
            required
            rows={4}
            placeholder="Ce que vous proposez, comment cela fonctionne et ce qui existe déjà."
            className={fieldClass}
          />
        </label>
      </fieldset>

      <div className="border-t border-brand-deep/5" />

      {/* Files */}
      <fieldset className="space-y-2">
        <legend className="mb-1 flex items-center gap-2 font-heading text-lg font-bold text-brand-deep">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-[11px] font-bold text-white">4</span>
          Pièces jointes <span className="text-xs font-medium text-brand-deep/35">(optionnel)</span>
        </legend>
        <label
          htmlFor="files"
          className="flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-brand-deep/20 bg-brand-gray px-4 py-6 text-center transition hover:border-brand-turquoise hover:bg-brand-turquoise/5"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 text-brand-turquoise" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
          <span className="mt-2 text-sm font-semibold text-brand-deep">
            {files.length > 0 ? `${files.length} fichier${files.length > 1 ? "s" : ""} sélectionné${files.length > 1 ? "s" : ""}` : "Ajouter des fichiers"}
          </span>
          <span className="mt-0.5 text-xs text-brand-deep/45">PDF ou images, 5 Mo maximum par fichier.</span>
          <input
            id="files"
            name="files"
            type="file"
            multiple
            accept=".pdf,image/*"
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
            className="sr-only"
          />
        </label>
      </fieldset>

      <div className="border-t border-brand-deep/5" />

      {/* Consents */}
      <fieldset className="space-y-2">
        <legend className="mb-1 flex items-center gap-2 font-heading text-lg font-bold text-brand-deep">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-[11px] font-bold text-white">5</span>
          Vos autorisations
        </legend>

        <label className="flex items-start gap-3 rounded-xl border border-brand-deep/10 p-3.5 transition has-[:checked]:border-brand-turquoise has-[:checked]:bg-brand-turquoise/5">
          <input type="checkbox" name="consentData" value="yes" className="mt-0.5 h-4 w-4 shrink-0 accent-brand-turquoise" />
          <span>
            <span className="block text-sm font-semibold text-brand-deep">Traitement de mes données (obligatoire)</span>
            <span className="block text-xs text-brand-deep/50">J'accepte qu'INNOVA BRIDGE traite ces informations pour étudier mon projet.</span>
          </span>
        </label>

        <label className="flex items-start gap-3 rounded-xl border border-brand-deep/10 p-3.5 transition has-[:checked]:border-brand-turquoise has-[:checked]:bg-brand-turquoise/5">
          <input type="checkbox" name="consentPublish" value="yes" className="mt-0.5 h-4 w-4 shrink-0 accent-brand-turquoise" />
          <span>
            <span className="block text-sm font-semibold text-brand-deep">Présentation lors d'un WEEKLY (optionnel)</span>
            <span className="block text-xs text-brand-deep/50">J'autorise la présentation publique de mon projet lors d'un événement.</span>
          </span>
        </label>

        <label className="flex items-start gap-3 rounded-xl border border-brand-deep/10 p-3.5 transition has-[:checked]:border-brand-turquoise has-[:checked]:bg-brand-turquoise/5">
          <input type="checkbox" name="consentCatalog" value="yes" className="mt-0.5 h-4 w-4 shrink-0 accent-brand-turquoise" />
          <span>
            <span className="block text-sm font-semibold text-brand-deep">Catalogue public (optionnel)</span>
            <span className="block text-xs text-brand-deep/50">J'autorise la publication des champs marqués PUBLIC uniquement.</span>
          </span>
        </label>
      </fieldset>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {message}
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-brand-deep/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-brand-deep/40">
          En envoyant ce formulaire, vous ne vous engagez à rien. INNOVA BRIDGE ne garantit aucun financement.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep transition hover:brightness-95 disabled:opacity-60"
        >
          {status === "loading" ? "Envoi en cours…" : "Soumettre mon projet"}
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
