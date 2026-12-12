import Link from "next/link";
import OpportunityProposalForm from "@/components/forms/OpportunityProposalForm";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Proposer une opportunité — INNOVA BRIDGE",
  description:
    "Vous connaissez un appel à projets, un concours ou une formation utile à la communauté ? Proposez-le à INNOVA BRIDGE, nous le vérifions avant publication.",
};

const steps = [
  { number: "01", title: "Vous proposez", text: "Le titre, les dates et le lien officiel de l'annonce." },
  { number: "02", title: "Nous vérifions", text: "L'équipe contrôle l'organisateur et les conditions." },
  { number: "03", title: "Nous publions", text: "L'opportunité apparaît dans la liste publique." },
  { number: "04", title: "La communauté en profite", text: "Les porteurs de projets peuvent candidater directement." },
];

export default function ProposeOpportunityPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto grid max-w-7xl items-end gap-6 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
              Proposer une opportunité
            </p>
            <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-deep sm:text-5xl">
              Une occasion à partager avec la communauté ?
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-deep/60">
              Appel à projets, concours, formation, financement : transmettez-nous l&apos;annonce.
              Nous la vérifions avant de la relayer aux porteurs de projets.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-self-end">
            {[
              { icon: "clock" as const, label: "2 minutes" },
              { icon: "check" as const, label: "Vérifié" },
              { icon: "spark" as const, label: "Utile" },
            ].map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-brand-deep shadow-sm"
              >
                <PublicIcon name={item.icon} className="h-4 w-4 text-brand-turquoise" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-14">
        {/* Form */}
        <div>
          <OpportunityProposalForm />
        </div>

        {/* Aside */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-brand-deep/5 bg-brand-gray p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-turquoise">
              Ce qui se passe ensuite
            </p>
            <ol className="mt-4 space-y-4">
              {steps.map((step, index) => (
                <li key={step.number} className="relative flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-heading text-[10px] font-bold text-brand-deep shadow-sm">
                      {step.number}
                    </span>
                    {index < steps.length - 1 && (
                      <span aria-hidden className="mt-1 w-px flex-1 bg-brand-deep/10" />
                    )}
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
            <p className="mt-3 font-heading text-base font-bold">Vos coordonnées restent privées.</p>
            <p className="mt-1 text-sm leading-relaxed text-white/60">
              Le nom et le contact que vous indiquez servent uniquement à l&apos;équipe pour vérifier
              la proposition. Ils ne sont jamais affichés publiquement.
            </p>
            <Link
              href="/opportunites"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-yellow hover:underline"
            >
              Voir les opportunités publiées
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-brand-deep/10 p-5">
            <p className="text-sm font-semibold text-brand-deep">Une question avant d&apos;envoyer ?</p>
            <p className="mt-1 text-xs leading-relaxed text-brand-deep/50">
              Écrivez-nous sur WhatsApp, nous pouvons vous aider à compléter les informations.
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
