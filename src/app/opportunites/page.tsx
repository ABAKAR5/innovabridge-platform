import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PublicIcon from "@/components/public/PublicIcon";
import OpportunityBrowser from "@/components/public/OpportunityBrowser";
import { toOpportunityItem } from "@/lib/opportunities";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Opportunités — INNOVA BRIDGE",
  description:
    "Appels à projets, concours et formations sélectionnés par INNOVA BRIDGE pour la communauté entrepreneuriale d'Abéché et du Tchad.",
};

const steps = [
  {
    icon: "calendar",
    title: "Une date limite claire",
    text: "Chaque annonce indique sa clôture et le temps qu'il reste pour candidater.",
  },
  {
    icon: "shield",
    title: "Vérifié par l'équipe",
    text: "Rien n'est publié sans un contrôle humain de la source et des conditions.",
  },
  {
    icon: "arrowUpRight",
    title: "Candidature directe",
    text: "Un lien ou un contact : vous postulez sans intermédiaire ni frais.",
  },
] as const;

const emptyChecklist = [
  "Des appels à projets et des concours, avec leur date limite",
  "Des formations et des programmes d'accompagnement",
  "Un lien direct pour candidater, ou notre contact WhatsApp",
];

export default async function OpportunitiesPage() {
  const opportunities = await prisma.opportunity.findMany({
    where: { isPublished: true },
    orderBy: [{ deadline: { sort: "asc", nulls: "last" } }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      type: true,
      description: true,
      deadline: true,
      link: true,
    },
  });

  const items = opportunities.map((opportunity) => toOpportunityItem(opportunity));

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <Image
          src="/images/apropos_img.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand-deep/95 to-brand-deep/80"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(14,159,142,0.35),transparent_45%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border-[40px] border-white/5"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-6 h-64 w-64 rounded-full border-[32px] border-brand-turquoise/10"
        />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-20">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-yellow">
              Opportunités
            </p>
            <h1 className="mt-3 max-w-2xl font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl" style={{ color: "white" }}>
              Appels, concours, formations.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              Une sélection d&apos;occasions à saisir pour les porteurs de projets et les entrepreneurs
              de la communauté. Chaque annonce précise sa date limite et la manière de candidater.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/proposer-une-opportunite"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-bold text-brand-deep transition hover:brightness-95"
              >
                Proposer une opportunité
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
              <Link
                href="/soumettre-projet"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-turquoise hover:text-brand-turquoise"
              >
                Soumettre mon projet
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/50">
              <span className="inline-flex items-center gap-1.5">
                <PublicIcon name="pin" className="h-3.5 w-3.5" /> Abéché — Tchad
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PublicIcon name="clock" className="h-3.5 w-3.5" /> Mise à jour en continu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PublicIcon name="shield" className="h-3.5 w-3.5" /> Vérifié avant publication
              </span>
            </div>
          </div>

          <aside className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-yellow">
              Comment ça marche
            </p>
            <ul className="mt-4 space-y-4">
              {steps.map((step) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-brand-turquoise">
                    <PublicIcon name={step.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/55">
              <PublicIcon name="spark" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-yellow" />
              <p>Un doute sur une annonce ? Écrivez-nous, nous vérifions avant de la relayer.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* List */}
      <section className="mx-auto max-w-6xl px-4 py-12 lg:py-16">
        {items.length === 0 ? (
          <div className="overflow-hidden rounded-3xl border border-brand-deep/10 bg-brand-gray">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_340px] lg:p-10">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm">
                  <PublicIcon name="ticket" className="h-5 w-5" />
                </span>
                <h2 className="mt-4 max-w-xl font-heading text-2xl font-bold leading-snug text-brand-deep sm:text-3xl">
                  Aucune opportunité publiée pour le moment.
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-deep/60">
                  Les appels à projets, concours et formations apparaissent ici dès qu&apos;ils sont
                  confirmés par l&apos;équipe. Voici ce que vous y trouverez :
                </p>
                <ul className="mt-5 space-y-3">
                  {emptyChecklist.map((line) => (
                    <li key={line} className="flex items-start gap-2.5 text-sm text-brand-deep/70">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/10 text-brand-turquoise">
                        <PublicIcon name="check" className="h-3 w-3" />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-brand-deep/10 bg-white p-5 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
                  Et en attendant ?
                </p>
                <p className="font-heading text-lg font-bold leading-snug text-brand-deep">
                  Deux façons de faire avancer les choses.
                </p>
                <Link
                  href="/proposer-une-opportunite"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-turquoise"
                >
                  Proposer une opportunité
                  <PublicIcon name="arrow" className="h-4 w-4" />
                </Link>
                <Link
                  href="/soumettre-projet"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-deep/15 px-5 py-2.5 text-sm font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
                >
                  Soumettre mon projet
                </Link>
                <div className="mt-1 flex items-start gap-2 border-t border-brand-deep/10 pt-3 text-xs leading-relaxed text-brand-deep/50">
                  <PublicIcon name="chat" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-turquoise" />
                  <p>
                    Vous connaissez une annonce à vérifier ?{" "}
                    <a
                      href="https://wa.me/23560449070"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-turquoise hover:underline"
                    >
                      Écrivez-nous sur WhatsApp
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <OpportunityBrowser items={items} />
        )}
      </section>

      {/* Suggest */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(14,159,142,0.28),transparent_45%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[32px] border-white/5"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-yellow">
              Partager une opportunité
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white sm:text-3xl">
              Vous organisez un appel ou un concours ?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
              Proposez-le à INNOVA BRIDGE. Nous le vérifions avant de le relayer à la communauté.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/proposer-une-opportunite"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:brightness-95"
            >
              Proposer une opportunité
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-brand-turquoise hover:text-brand-turquoise"
            >
              Nous écrire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
