import Link from "next/link";
import ProjectSubmitForm from "@/components/forms/ProjectSubmitForm";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Soumettre un projet — INNOVA BRIDGE",
  description:
    "Racontez votre projet en trois minutes. Réception, étude et orientation sont gratuites et confidentielles chez INNOVA BRIDGE.",
};

const steps = [
  { number: "01", title: "Vous racontez", text: "Le problème, la solution et le besoin principal." },
  { number: "02", title: "Nous étudions", text: "Lecture confidentielle et évaluation des besoins." },
  { number: "03", title: "Nous vous orientons", text: "Vers le pôle, les experts ou le partenaire adapté." },
  { number: "04", title: "Vous avancez", text: "Mise en relation, accompagnement et suivi." },
];

export default function SubmitProjectPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto grid max-w-7xl items-end gap-6 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Soumettre un projet</p>
            <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-deep sm:text-5xl">
              Racontez-nous votre idée. On s'occupe du premier tri.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-deep/60">
              Pas besoin d'un dossier parfait. Décrivez ce que vous construisez, ce qui bloque et ce dont
              vous avez besoin. Nous vous répondons avec une prochaine étape claire.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-self-end">
            {[
              { icon: "clock" as const, label: "3 minutes" },
              { icon: "check" as const, label: "Gratuit" },
              { icon: "shield" as const, label: "Confidentiel" },
            ].map((item) => (
              <li key={item.label} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-brand-deep shadow-sm">
                <PublicIcon name={item.icon} className="h-4 w-4 text-brand-turquoise" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-14">
        {/* Form */}
        <div className="rounded-2xl border border-brand-deep/5 bg-white p-5 shadow-sm sm:p-7">
          <ProjectSubmitForm />
        </div>

        {/* Aside */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-brand-deep/5 bg-brand-gray p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-turquoise">Après l'envoi</p>
            <ol className="mt-4 space-y-4">
              {steps.map((step, index) => (
                <li key={step.number} className="relative flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-heading text-[10px] font-bold text-brand-deep shadow-sm">
                      {step.number}
                    </span>
                    {index < steps.length - 1 && <span aria-hidden className="mt-1 w-px flex-1 bg-brand-deep/10" />}
                  </div>
                  <div className="pb-1">
                    <p className="font-heading text-sm font-bold text-brand-deep">{step.title}</p>
                    <p className="mt-0.5 text-xs text-brand-deep/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-brand-deep p-6 text-white">
            <PublicIcon name="shield" className="h-6 w-6 text-brand-yellow" />
            <p className="mt-3 font-heading text-base font-bold">Votre idée reste protégée.</p>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Aucune publication, aucune mise en relation et aucune présentation publique sans votre
              consentement explicite.
            </p>
            <Link href="/a-propos" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-yellow hover:underline">
              Nos engagements
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-brand-deep/10 p-5">
            <p className="text-sm font-semibold text-brand-deep">Besoin d'aide pour remplir ?</p>
            <p className="mt-1 text-xs leading-relaxed text-brand-deep/50">
              Écrivez-nous sur WhatsApp, nous pouvons vous guider.
            </p>
            <a
              href="https://wa.me/23560449070"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-turquoise px-4 py-2 text-xs font-bold text-white transition hover:brightness-95"
            >
              <PublicIcon name="chat" className="h-4 w-4" />
              Ouvrir WhatsApp
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}
