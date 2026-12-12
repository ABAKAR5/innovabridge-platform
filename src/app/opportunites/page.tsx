import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PublicIcon from "@/components/public/PublicIcon";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Opportunités — INNOVA BRIDGE",
  description:
    "Appels à projets, concours et formations sélectionnés par INNOVA BRIDGE pour la communauté entrepreneuriale d'Abéché et du Tchad.",
};

const typeLabels: Record<string, string> = {
  CALL_FOR_PROJECTS: "Appel à projets",
  CONTEST: "Concours",
  TRAINING: "Formation",
  OTHER: "Opportunité",
};

const typeStyles: Record<string, string> = {
  CALL_FOR_PROJECTS: "bg-brand-turquoise/10 text-brand-turquoise",
  CONTEST: "bg-brand-yellow/20 text-[#8a6400]",
  TRAINING: "bg-brand-deep/5 text-brand-deep",
  OTHER: "bg-brand-gray text-brand-deep/60",
};

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit" }).format(date);
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { month: "short" })
    .format(date)
    .replace(".", "")
    .toUpperCase();
}

function formatFullDate(date: Date) {
  const value = new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function deadlineState(deadline: Date | null) {
  if (!deadline) return { label: "Candidature ouverte", tone: "open" as const, days: null };
  const days = Math.ceil((deadline.getTime() - Date.now()) / 86_400_000);
  if (days < 0) return { label: "Date limite dépassée", tone: "closed" as const, days };
  if (days === 0) return { label: "Dernier jour", tone: "soon" as const, days };
  if (days <= 7) return { label: `Plus que ${days} jour${days > 1 ? "s" : ""}`, tone: "soon" as const, days };
  return { label: "Candidature ouverte", tone: "open" as const, days };
}

export default async function OpportunitiesPage() {
  const opportunities = await prisma.opportunity.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-white">
      <div aria-hidden className="h-1 w-full bg-gradient-to-r from-brand-turquoise via-brand-yellow to-brand-deep" />

      {/* Hero */}
      <section className="border-b border-brand-deep/5">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 py-12 lg:grid-cols-[1fr_auto] lg:py-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Opportunités</p>
            <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-deep sm:text-5xl">
              Appels, concours, formations.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-deep/60">
              Une sélection d'occasions à saisir pour les porteurs de projets et les entrepreneurs de la
              communauté. Chaque annonce précise sa date limite et la manière de candidater.
            </p>
          </div>
          <p aria-hidden className="hidden font-heading text-7xl font-extrabold leading-none tracking-tighter text-brand-deep/10 lg:block">
            {String(opportunities.length).padStart(2, "0")}
          </p>
        </div>
      </section>

      {/* List */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-4 lg:pb-20">
        {opportunities.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-brand-deep/15 bg-brand-gray px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-turquoise shadow-sm">
              <PublicIcon name="ticket" className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-deep">Aucune opportunité publiée pour le moment.</h2>
            <p className="mt-2 max-w-md text-sm text-brand-deep/55">
              Les appels à projets, concours et formations sont publiés ici dès qu'ils sont confirmés.
              Vous en connaissez un qui mérite d'être partagé ?
            </p>
            <Link href="/proposer-une-opportunite" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-turquoise">
              Proposer une opportunité
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div>
            {opportunities.map((opportunity) => {
              const state = deadlineState(opportunity.deadline);
              const typeLabel = typeLabels[opportunity.type] ?? "Opportunité";
              const typeStyle = typeStyles[opportunity.type] ?? typeStyles.OTHER;

              return (
                <article
                  key={opportunity.id}
                  className="grid gap-5 border-b border-brand-deep/10 py-7 md:grid-cols-[96px_1fr_auto] md:items-start md:gap-8"
                >
                  {/* Date / status tile */}
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-0">
                    {opportunity.deadline ? (
                      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-brand-gray">
                        <span className="font-heading text-xl font-extrabold leading-none text-brand-deep">
                          {formatDay(opportunity.deadline)}
                        </span>
                        <span className="mt-0.5 text-[9px] font-bold tracking-wider text-brand-turquoise">
                          {formatMonth(opportunity.deadline)}
                        </span>
                      </div>
                    ) : (
                      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-brand-turquoise/10 text-brand-turquoise">
                        <PublicIcon name="calendar" className="h-6 w-6" />
                      </div>
                    )}
                    <p
                      className={`text-[10px] font-bold uppercase tracking-wide ${
                        state.tone === "soon"
                          ? "text-[#a97900]"
                          : state.tone === "closed"
                            ? "text-brand-deep/35"
                            : "text-brand-turquoise"
                      }`}
                    >
                      {state.label}
                    </p>
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${typeStyle}`}>
                        {typeLabel}
                      </span>
                      {opportunity.deadline && (
                        <span className="text-xs text-brand-deep/45">Clôture le {formatFullDate(opportunity.deadline)}</span>
                      )}
                    </div>
                    <h2 className="mt-2 font-heading text-xl font-bold leading-snug text-brand-deep sm:text-2xl">
                      {opportunity.title}
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-deep/60">{opportunity.description}</p>
                  </div>

                  {/* Action */}
                  <div className="md:pt-1">
                    {opportunity.link ? (
                      <a
                        href={opportunity.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-turquoise"
                      >
                        {state.tone === "closed" ? "Voir l'annonce" : "Postuler"}
                        <PublicIcon name="arrowUpRight" className="h-4 w-4" />
                      </a>
                    ) : (
                      <a
                        href="https://wa.me/23560449070"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-brand-deep/15 px-5 py-2.5 text-sm font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
                      >
                        <PublicIcon name="chat" className="h-4 w-4" />
                        Nous contacter
                      </a>
                    )}
                  </div>
                </article>
              );
            })}

            <p className="mt-6 text-xs text-brand-deep/40">
              INNOVA BRIDGE relaie ces opportunités à titre informatif. Les conditions font foi chez l'organisateur.
            </p>
          </div>
        )}
      </section>

      {/* Suggest */}
      <section className="border-y border-brand-deep/5 bg-brand-gray py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm">
              <PublicIcon name="spark" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-lg font-bold text-brand-deep">Vous organisez un appel ou un concours ?</h2>
              <p className="mt-1 max-w-xl text-sm text-brand-deep/55">
                Proposez-le à INNOVA BRIDGE. Nous le vérifions avant de le relayer à la communauté.
              </p>
            </div>
          </div>
          <Link href="/proposer-une-opportunite" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-turquoise">
            Proposer une opportunité
            <PublicIcon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
