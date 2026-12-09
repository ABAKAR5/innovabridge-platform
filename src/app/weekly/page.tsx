import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import RegistrationForm from "@/components/forms/RegistrationForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "INNOVA BRIDGE WEEKLY - Le rendez-vous du samedi",
  description:
    "Chaque samedi à Abéché : un projet présenté, des experts, des échanges et un réseau qui grandit. Découvrez le prochain INNOVA BRIDGE WEEKLY et réservez votre place.",
};

const TZ = "Africa/Ndjamena";

const programme = [
  { time: "15:00", duration: "15 min", title: "Accueil & installation", text: "Badge, café, premiers échanges. Tout le monde s'installe." },
  { time: "15:15", duration: "15 min", title: "INNOVA BRIDGE en 15 minutes", text: "La mission, les pôles et les opportunités à saisir cette semaine." },
  { time: "15:30", duration: "20 min", title: "Pitch du projet invité", text: "Un porteur présente son idée, son marché et ce qu'il recherche." },
  { time: "15:50", duration: "30 min", title: "Questions & échanges", text: "La salle réagit, challenge le projet et propose des pistes concrètes." },
  { time: "16:20", duration: "30 min", title: "Interventions d'experts", text: "Financement, juridique, marché, technique : des réponses utiles." },
  { time: "16:50", duration: "25 min", title: "Réseautage", text: "Rencontres ciblées entre porteurs, partenaires et institutions." },
];

const benefits = [
  { icon: "mic", title: "Un projet, un vrai retour", text: "Pas un discours : un porteur présente, la salle questionne, les experts recadrent." },
  { icon: "users", title: "Des gens qui peuvent agir", text: "Investisseurs, institutions, entreprises et accompagnateurs réunis dans la même salle." },
  { icon: "spark", title: "Une étincelle chaque samedi", text: "Une rencontre courte, concrète et régulière pour faire avancer les idées." },
];

const faqs = [
  { q: "Faut-il s'inscrire pour participer ?", a: "Oui. L'entrée est gratuite, mais les places sont limitées. L'inscription en ligne nous permet de préparer l'accueil et de vous confirmer votre place." },
  { q: "Puis-je présenter mon projet au WEEKLY ?", a: "Oui. Soumettez votre projet via le formulaire en ligne. L'équipe INNOVA BRIDGE sélectionne les projets invités en fonction du stade d'avancement et du thème de la semaine." },
  { q: "Combien de temps dure la rencontre ?", a: "2 h 15, de 15 h 00 à 17 h 15. Le format est pensé pour tenir dans un samedi après-midi, sans temps mort." },
  { q: "Où se déroule le WEEKLY ?", a: "À Abéché, Tchad. Le lieu exact est rappelé sur chaque édition et dans la confirmation d'inscription." },
];

type IconName = keyof typeof ICON_PATHS;

const ICON_PATHS = {
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.7 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.3 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </>
  ),
  users: (
    <>
      <path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19" />
      <circle cx="10" cy="8" r="3" />
      <path d="M20 19v-1.3a3.3 3.3 0 0 0-2.5-3.2M16.2 5.2a3 3 0 0 1 0 5.6" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
    </>
  ),
  spark: <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  ticket: (
    <>
      <path d="M4 8.5V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.5a2.5 2.5 0 0 0 0-5Z" />
      <path d="M14 5v14" strokeDasharray="2 2" />
    </>
  ),
} as const;

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[name]}
    </svg>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatFullDate(date: Date) {
  return capitalize(new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TZ }).format(date));
}

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", timeZone: TZ }).format(date);
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: TZ }).format(date).replace(".", "").toUpperCase();
}

function formatWeekday(date: Date) {
  return capitalize(new Intl.DateTimeFormat("fr-FR", { weekday: "short", timeZone: TZ }).format(date).replace(".", ""));
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(date).replace(":", " h ");
}

function formatTimeRange(start: Date, end: Date | null) {
  if (!end) return formatTime(start);
  return `${formatTime(start)} – ${formatTime(end)}`;
}

type WeeklyEvent = {
  id: string;
  title: string;
  eventDate: Date;
  endDate: Date | null;
  location: string;
  capacity: number;
  description: string | null;
  invitedProject: string | null;
  experts: string | null;
  coverImage: string | null;
  _count: { registrations: number };
};

function CoverMedia({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // Event covers are admin-provided paths or URLs, so the plain image element
    // keeps both cases working without a per-domain next/image configuration.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} />
  );
}

function BrandCover({ compact = false }: { compact?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-brand-deep">
      <div
        aria-hidden
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 15%, #0E9F8E 0, transparent 45%), radial-gradient(circle at 85% 90%, #F5B700 0, transparent 42%)",
        }}
      />
      <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15" />
      <div aria-hidden className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full border border-white/10" />
      <div className={`relative flex h-full flex-col justify-between ${compact ? "p-4" : "p-6"}`}>
        <Image src="/logo/logo-white-lockup.png" alt="INNOVA BRIDGE" width={538} height={382} className={compact ? "h-7 w-auto" : "h-11 w-auto"} />
        <div>
          <p className={`font-heading font-extrabold tracking-tight text-white/15 ${compact ? "text-3xl" : "text-5xl"}`}>WEEKLY</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-yellow">Le rendez-vous du samedi</p>
        </div>
      </div>
    </div>
  );
}

function EventPoster({ event, compact = false }: { event?: WeeklyEvent | null; compact?: boolean }) {
  return (
    <>
      {event?.coverImage ? (
        <CoverMedia src={event.coverImage} alt={`Couverture de ${event.title}`} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <BrandCover compact={compact} />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/30 to-transparent" />
    </>
  );
}

export default async function WeeklyPage() {
  const now = new Date();
  const events = await prisma.event.findMany({
    where: { isPublished: true },
    orderBy: { eventDate: "asc" },
    include: { _count: { select: { registrations: true } } },
  });

  const upcoming = events.filter((event) => event.eventDate >= now);
  const past = events.filter((event) => event.eventDate < now).reverse();
  const nextEvent = upcoming[0] ?? null;
  const editions = [...upcoming, ...past];
  const remaining = nextEvent ? Math.max(0, nextEvent.capacity - nextEvent._count.registrations) : 0;

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 8% 8%, rgba(14,159,142,0.42) 0, transparent 38%), radial-gradient(circle at 92% 88%, rgba(245,183,0,0.28) 0, transparent 36%)",
          }}
        />
        <div aria-hidden className="absolute -left-24 top-24 h-72 w-72 rounded-full border border-white/10" />
        <div aria-hidden className="absolute -right-20 bottom-0 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              INNOVA BRIDGE WEEKLY
            </p>
            <h1 className="mt-5 max-w-2xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: "white" }}>
              Le samedi, les idées trouvent leur pont.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Un projet présenté. Des experts qui répondent. Une communauté qui se rencontre.
              2 h 15 pour passer de l'idée à l'opportunité, à Abéché.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45"><Icon name="calendar" className="h-3.5 w-3.5" />Quand</dt>
                <dd className="mt-1 text-sm font-semibold text-white">Samedi · 15 h 00</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45"><Icon name="pin" className="h-3.5 w-3.5" />Où</dt>
                <dd className="mt-1 text-sm font-semibold text-white">Abéché, Tchad</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45"><Icon name="ticket" className="h-3.5 w-3.5" />Accès</dt>
                <dd className="mt-1 text-sm font-semibold text-white">Gratuit, sur inscription</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#inscription" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep shadow-lg shadow-brand-yellow/10 transition hover:-translate-y-0.5 hover:shadow-xl">
                Réserver ma place
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="#programme" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white">
                Voir le programme
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/45">Places limitées · Ouvert aux porteurs, étudiants, entrepreneurs, partenaires et institutions.</p>
          </div>

          {/* Poster */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden className="absolute -inset-3 rounded-[38px] bg-gradient-to-br from-brand-turquoise/25 via-transparent to-brand-yellow/25 blur-2xl" />
            <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-brand-deep">
                <EventPoster event={nextEvent} />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-brand-yellow px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-deep">
                    {nextEvent ? "Prochaine édition" : "Bientôt"}
                  </span>
                  {nextEvent && (
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {remaining} place{remaining > 1 ? "s" : ""} restante{remaining > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  {nextEvent ? (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">{formatWeekday(nextEvent.eventDate)} {formatDay(nextEvent.eventDate)} {formatMonth(nextEvent.eventDate)}</p>
                      <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl">{nextEvent.title}</h2>
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75">
                        <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-3.5 w-3.5" />{formatTimeRange(nextEvent.eventDate, nextEvent.endDate)}</span>
                        <span className="inline-flex items-center gap-1.5"><Icon name="pin" className="h-3.5 w-3.5" />{nextEvent.location}</span>
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">INNOVA BRIDGE WEEKLY</p>
                      <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-white">La prochaine date arrive.</h2>
                      <p className="mt-2 text-xs text-white/75">Chaque samedi, à Abéché. Les prochaines éditions seront annoncées ici.</p>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Rendez-vous</p>
                  <p className="font-heading text-sm font-bold text-white">{nextEvent ? formatFullDate(nextEvent.eventDate) : "Chaque samedi · Abéché"}</p>
                </div>
                <span className="rounded-full bg-brand-turquoise px-3 py-1 text-[11px] font-bold text-white">{nextEvent ? formatTime(nextEvent.eventDate) : "15 h 00"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="relative z-10 mx-auto -mt-7 max-w-7xl px-4">
        <div className="grid gap-3 rounded-2xl border border-brand-deep/5 bg-white p-3 shadow-xl shadow-brand-deep/5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "calendar", label: "Quand", value: "Chaque samedi", detail: "15 h 00 – 17 h 15" },
            { icon: "pin", label: "Où", value: nextEvent?.location || "Abéché, Tchad", detail: "Lieu précis sur chaque édition" },
            { icon: "mic", label: "Format", value: "2 h 15", detail: "Pitch, échanges, experts" },
            { icon: "ticket", label: "Accès", value: "Gratuit", detail: "Sur inscription, places limitées" },
          ].map((fact) => (
            <div key={fact.label} className="flex items-start gap-3 rounded-xl px-3 py-3 transition hover:bg-brand-gray">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-turquoise/10 text-brand-turquoise">
                <Icon name={fact.icon as IconName} className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-deep/40">{fact.label}</p>
                <p className="mt-0.5 text-sm font-bold text-brand-deep">{fact.value}</p>
                <p className="text-xs text-brand-deep/50">{fact.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Pourquoi venir</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            Une rencontre courte. Des résultats concrets.
          </h2>
          <p className="mt-3 text-brand-deep/65">
            Le WEEKLY n'est pas une conférence de plus. C'est un rendez-vous régulier où un projet réel est mis sur la table, challengé et connecté.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="group relative overflow-hidden rounded-2xl border border-brand-deep/5 bg-brand-gray p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-deep/5">
              <span className="absolute right-4 top-4 font-heading text-4xl font-extrabold text-brand-deep/5">0{index + 1}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm">
                <Icon name={benefit.icon as IconName} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-deep/65">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-24 border-y border-brand-deep/5 bg-brand-gray py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Le déroulé</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              2 h 15, sans temps mort.
            </h2>
            <p className="mt-3 max-w-xl text-brand-deep/65">Un format rodé, le même chaque samedi : on accueille, on présente, on questionne, on connecte.</p>

            <ol className="mt-8 space-y-3">
              {programme.map((step, index) => (
                <li key={step.time} className="relative flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex flex-col items-center">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-deep text-xs font-bold text-white">{index + 1}</span>
                    {index < programme.length - 1 && <span aria-hidden className="mt-1 w-px flex-1 bg-brand-deep/10" />}
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="rounded-full bg-brand-yellow/15 px-2.5 py-0.5 text-xs font-bold text-brand-deep">{step.time}</p>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-deep/40">{step.duration}</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-base font-bold text-brand-deep">{step.title}</h3>
                    <p className="text-sm text-brand-deep/60">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:pt-10">
            <div className="overflow-hidden rounded-3xl border border-brand-deep/5 bg-white shadow-xl shadow-brand-deep/5">
              <div className="relative aspect-[16/9] overflow-hidden bg-brand-deep">
                <EventPoster event={nextEvent} compact />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">Édition à venir</p>
                  <p className="mt-1 font-heading text-lg font-extrabold leading-tight text-white">{nextEvent ? nextEvent.title : "Prochaine date à annoncer"}</p>
                </div>
              </div>
              <div className="space-y-4 p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-turquoise/10 text-brand-turquoise"><Icon name="mic" className="h-4 w-4" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-deep/40">Projet invité</p>
                    <p className="text-sm font-semibold text-brand-deep">{nextEvent?.invitedProject || "Annoncé prochainement"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-yellow/15 text-[#8a6400]"><Icon name="users" className="h-4 w-4" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-deep/40">Experts</p>
                    <p className="text-sm font-semibold text-brand-deep">{nextEvent?.experts || "Intervenants confirmés chaque semaine"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-deep/5 text-brand-deep"><Icon name="pin" className="h-4 w-4" /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-deep/40">Lieu</p>
                    <p className="text-sm font-semibold text-brand-deep">{nextEvent?.location || "Abéché, Tchad"}</p>
                  </div>
                </div>
                <div className="rounded-xl bg-brand-gray p-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-brand-deep">
                    <span>Places disponibles</span>
                    <span>{nextEvent ? `${remaining} / ${nextEvent.capacity}` : "À venir"}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-deep/10">
                    <div className="h-full rounded-full bg-brand-turquoise" style={{ width: nextEvent ? `${Math.min(100, Math.round((remaining / Math.max(1, nextEvent.capacity)) * 100))}%` : "0%" }} />
                  </div>
                </div>
                <Link href="#inscription" className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-deep px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-turquoise">
                  Je réserve ma place
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Editions */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Les éditions</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Chaque WEEKLY a sa propre histoire.
            </h2>
            <p className="mt-3 text-brand-deep/65">Retrouvez l'édition à venir et les rencontres déjà organisées. Chaque affiche raconte un projet, une salle, une étape.</p>
          </div>
          <p className="rounded-full border border-brand-deep/10 px-3 py-1 text-xs font-semibold text-brand-deep/50">{editions.length} édition{editions.length > 1 ? "s" : ""} publiée{editions.length > 1 ? "s" : ""}</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {editions.map((event) => {
            const isNext = nextEvent?.id === event.id;
            const isPast = event.eventDate < now;
            return (
              <article key={event.id} id={`edition-${event.id}`} className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-brand-deep/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-deep/5">
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep">
                  <EventPoster event={event} compact />
                  <div className="absolute left-3 top-3 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white/95 shadow-sm">
                    <span className="font-heading text-lg font-extrabold leading-none text-brand-deep">{formatDay(event.eventDate)}</span>
                    <span className="text-[9px] font-bold tracking-wider text-brand-turquoise">{formatMonth(event.eventDate)}</span>
                  </div>
                  <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${isPast ? "bg-white/15 text-white backdrop-blur" : "bg-brand-yellow text-brand-deep"}`}>
                    {isPast ? "Édition passée" : isNext ? "À venir" : "Ouverte"}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-yellow">{formatWeekday(event.eventDate)} · {formatTime(event.eventDate)}</p>
                    <h3 className="mt-1 line-clamp-2 font-heading text-lg font-extrabold leading-tight text-white">{event.title}</h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-deep/55"><Icon name="pin" className="h-3.5 w-3.5" />{event.location}</p>
                  {event.description && <p className="mt-2 line-clamp-2 text-sm text-brand-deep/60">{event.description}</p>}
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <span className="text-xs font-semibold text-brand-deep/45">{event._count.registrations} inscrit{event._count.registrations > 1 ? "s" : ""}</span>
                    {isNext ? (
                      <Link href="#inscription" className="inline-flex items-center gap-1 text-xs font-bold text-brand-turquoise hover:underline">
                        S'inscrire <Icon name="arrow" className="h-3.5 w-3.5" />
                      </Link>
                    ) : isPast ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-deep/35"><Icon name="check" className="h-3.5 w-3.5" />Terminée</span>
                    ) : (
                      <Link href="#inscription" className="inline-flex items-center gap-1 text-xs font-bold text-brand-turquoise hover:underline">Réserver <Icon name="arrow" className="h-3.5 w-3.5" /></Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <article className="flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-brand-deep/15 bg-brand-gray p-6">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm"><Icon name="calendar" className="h-5 w-5" /></span>
              <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">Les prochaines dates arrivent</h3>
              <p className="mt-2 text-sm text-brand-deep/60">Chaque samedi, un nouveau projet et de nouveaux invités. Les prochaines éditions seront publiées ici.</p>
            </div>
            <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-deep/40"><span className="h-1.5 w-1.5 rounded-full bg-brand-turquoise" />Rythme hebdomadaire</p>
          </article>
        </div>
      </section>

      {/* Registration */}
      <section id="inscription" className="relative scroll-mt-24 overflow-hidden bg-brand-deep py-14 text-white lg:py-20">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 20%, rgba(14,159,142,0.35) 0, transparent 40%), radial-gradient(circle at 90% 85%, rgba(245,183,0,0.25) 0, transparent 38%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">Inscription</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">Réservez votre place au prochain WEEKLY.</h2>
            <p className="mt-4 max-w-lg text-white/70">
              L'entrée est gratuite, mais les places sont limitées. Remplissez le formulaire : vous recevrez une confirmation et toutes les informations pratiques.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Gratuit et ouvert à tous",
                "Confirmation par téléphone ou WhatsApp",
                "Un projet présenté, des experts, du réseau",
                "2 h 15 seulement, le samedi après-midi",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/20 text-brand-turquoise"><Icon name="check" className="h-3 w-3" /></span>
                  {item}
                </li>
              ))}
            </ul>
            {nextEvent && (
              <div className="mt-7 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5"><Icon name="calendar" className="h-3.5 w-3.5 text-brand-yellow" />{formatFullDate(nextEvent.eventDate)}</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-3.5 w-3.5 text-brand-yellow" />{formatTimeRange(nextEvent.eventDate, nextEvent.endDate)}</span>
                <span className="inline-flex items-center gap-1.5"><Icon name="pin" className="h-3.5 w-3.5 text-brand-yellow" />{nextEvent.location}</span>
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-black/20 sm:p-8">
            {nextEvent ? (
              remaining > 0 ? (
                <RegistrationForm eventTitle={nextEvent.title} />
              ) : (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-yellow/15 text-[#8a6400]"><Icon name="ticket" className="h-7 w-7" /></span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-deep">Cette édition est complète</h3>
                  <p className="mt-2 max-w-sm text-sm text-brand-deep/60">Toutes les places ont été réservées. Contactez-nous pour être prioritaire à la prochaine édition.</p>
                  <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">Nous contacter <Icon name="arrow" className="h-4 w-4" /></Link>
                </div>
              )
            ) : (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-turquoise/10 text-brand-turquoise"><Icon name="calendar" className="h-7 w-7" /></span>
                <h3 className="mt-4 font-heading text-xl font-bold text-brand-deep">Prochaine date en préparation</h3>
                <p className="mt-2 max-w-sm text-sm text-brand-deep/60">Les inscriptions ouvriront dès l'annonce de la prochaine édition. Revenez bientôt.</p>
                <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">Nous contacter <Icon name="arrow" className="h-4 w-4" /></Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14 lg:py-20">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Questions fréquentes</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">Tout ce qu'il faut savoir.</h2>
        </div>
        <div className="mt-8 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border border-brand-deep/5 bg-brand-gray px-5 py-4 transition open:bg-white open:shadow-md open:shadow-brand-deep/5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-sm font-bold text-brand-deep marker:hidden sm:text-base">
                {faq.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-brand-deep transition group-open:rotate-45 group-open:bg-brand-turquoise group-open:text-white">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-brand-deep/65">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
