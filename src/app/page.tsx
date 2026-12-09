import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PublicIcon from "@/components/public/PublicIcon";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "INNOVA BRIDGE — Des idées d'ici, des opportunités sans frontières",
  description:
    "INNOVA BRIDGE accueille, structure et connecte les porteurs de projets d'Abéché et du Tchad aux compétences, aux partenaires et aux financeurs.",
};

const TZ = "Africa/Ndjamena";

const pillars = [
  {
    icon: "compass" as const,
    title: "Accueillir",
    text: "Une idée, un prototype, une activité naissante : nous écoutons le projet tel qu'il est, sans le déformer.",
  },
  {
    icon: "layers" as const,
    title: "Structurer",
    text: "Faisabilité, plan d'affaires, formations et retours d'experts pour transformer l'intuition en projet solide.",
  },
  {
    icon: "users" as const,
    title: "Connecter",
    text: "Partenaires, institutions, investisseurs et mentors : les bonnes personnes au bon moment du parcours.",
  },
];

const journey = [
  { number: "01", title: "Soumettre", text: "Un formulaire de 3 minutes." },
  { number: "02", title: "Évaluer", text: "Maturité, faisabilité, utilité." },
  { number: "03", title: "Orienter", text: "Vers le pôle et les experts adaptés." },
  { number: "04", title: "Accompagner", text: "Mise en relation et suivi." },
];

const audiences = [
  {
    label: "Porteur de projet",
    title: "Vous avez une idée ou une activité naissante",
    text: "Soumettez votre projet. Nous l'étudions en confidentialité et vous indiquons la prochaine étape utile.",
    href: "/soumettre-projet",
    cta: "Soumettre mon projet",
  },
  {
    label: "Partenaire / financeur",
    title: "Vous cherchez des projets à soutenir",
    text: "Rejoignez le réseau, accédez à des projets qualifiés et rencontrez les porteurs lors des WEEKLY.",
    href: "/inscription",
    cta: "Créer un compte partenaire",
  },
  {
    label: "Institution / université",
    title: "Vous voulez ancrer l'innovation localement",
    text: "Co-construisez des programmes, accueillez des rencontres et connectez vos étudiants à l'écosystème.",
    href: "/contact",
    cta: "Nous écrire",
  },
];

type NextEvent = {
  id: string;
  title: string;
  eventDate: Date;
  endDate: Date | null;
  location: string;
  capacity: number;
  invitedProject: string | null;
  coverImage: string | null;
  _count: { registrations: number };
};

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", timeZone: TZ }).format(date);
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: TZ }).format(date).replace(".", "").toUpperCase();
}

function formatFullDate(date: Date) {
  return capitalize(
    new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: TZ,
    }).format(date)
  );
}

function formatTimeRange(start: Date, end: Date | null) {
  const time = (value: Date) =>
    new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: TZ })
      .format(value)
      .replace(":", " h ");
  return end ? `${time(start)} – ${time(end)}` : time(start);
}

function WeeklyPoster({ event }: { event: NextEvent | null }) {
  const remaining = event ? Math.max(0, event.capacity - event._count.registrations) : 0;

  return (
    <article className="relative overflow-hidden rounded-3xl bg-white text-brand-deep shadow-2xl shadow-black/30">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-deep">
        {event?.coverImage ? (
          // Event covers are admin-provided paths or URLs.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={event.coverImage} alt={`Couverture de ${event.title}`} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0">
            <div
              aria-hidden
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 18% 18%, #0E9F8E 0, transparent 46%), radial-gradient(circle at 84% 88%, #F5B700 0, transparent 42%)",
              }}
            />
            <div aria-hidden className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/15" />
            <div className="absolute inset-0 flex flex-col justify-between p-5">
              <Image src="/logo/logo-white-lockup.png" alt="" width={538} height={382} className="h-9 w-auto" />
              <div>
                <p className="font-heading text-3xl font-extrabold tracking-tight text-white/20">WEEKLY</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.28em] text-brand-yellow">Le rendez-vous du samedi</p>
              </div>
            </div>
          </div>
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand-deep">
          {event ? "Prochain WEEKLY" : "WEEKLY"}
        </span>
        {event ? (
          <div className="absolute left-4 top-14 flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-white/95 shadow-sm">
            <span className="font-heading text-lg font-extrabold leading-none text-brand-deep">{formatDay(event.eventDate)}</span>
            <span className="text-[9px] font-bold tracking-wider text-brand-turquoise">{formatMonth(event.eventDate)}</span>
          </div>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
            {event ? formatFullDate(event.eventDate) : "Chaque samedi · Abéché"}
          </p>
          <h2 className="mt-1 font-heading text-xl font-extrabold leading-tight text-white">
            {event ? event.title : "La prochaine édition arrive."}
          </h2>
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-deep/60">
          <span className="inline-flex items-center gap-1.5">
            <PublicIcon name="clock" className="h-3.5 w-3.5 text-brand-turquoise" />
            {event ? formatTimeRange(event.eventDate, event.endDate) : "15 h 00 – 17 h 15"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PublicIcon name="pin" className="h-3.5 w-3.5 text-brand-turquoise" />
            {event?.location || "Abéché, Tchad"}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-deep/5 pt-4">
          <Link href="/weekly#inscription" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">
            {event ? "Réserver ma place" : "Découvrir le WEEKLY"}
            <PublicIcon name="arrow" className="h-4 w-4" />
          </Link>
          <span className="text-xs font-semibold text-brand-deep/45">
            {event ? `${remaining} place${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}` : "Entrée gratuite"}
          </span>
        </div>
      </div>
    </article>
  );
}

export default async function HomePage() {
  const now = new Date();
  const nextEvent = await prisma.event.findFirst({
    where: { isPublished: true, eventDate: { gte: now } },
    orderBy: { eventDate: "asc" },
    include: { _count: { select: { registrations: true } } },
  });

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 6% 10%, rgba(14,159,142,0.42) 0, transparent 36%), radial-gradient(circle at 94% 82%, rgba(245,183,0,0.26) 0, transparent 34%)",
          }}
        />
        <div aria-hidden className="absolute -left-28 top-32 h-80 w-80 rounded-full border border-white/10" />
        <div aria-hidden className="absolute -right-24 bottom-10 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              Plateforme d'accompagnement · Abéché, Tchad
            </p>
            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.65rem]" style={{ color: "white" }}>
              Des idées d'ici.
              <br />
              <span className="text-brand-yellow">Des opportunités</span> sans frontières.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Nous accueillons les porteurs de projets, structurons leurs idées et les connectons aux
              compétences, aux partenaires et aux financeurs qui peuvent les faire avancer.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/soumettre-projet"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep shadow-lg shadow-brand-yellow/10 transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Soumettre mon projet
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
              <Link
                href="/poles"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
              >
                Explorer les pôles
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/45">Gratuit · confidentiel · sans engagement de financement.</p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-turquoise/25 via-transparent to-brand-yellow/25 blur-2xl" />
            <div className="relative">
              <WeeklyPoster event={nextEvent} />
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-4 sm:grid-cols-4">
            {[
              { value: "6", label: "pôles complémentaires" },
              { value: "7", label: "étapes d'accompagnement" },
              { value: "3 min", label: "pour soumettre un projet" },
              { value: "0 FCFA", label: "pour être écouté" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 py-5 sm:px-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-heading text-2xl font-extrabold text-white">{stat.value}</span>
                  <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wide text-white/45">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Doctrine */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Notre manière de faire</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Un pont, pas une promesse.
            </h2>
          </div>
          <p className="max-w-xl text-brand-deep/65 lg:justify-self-end">
            Nous ne vendons pas du financement. Nous construisons le chemin qui mène à l'opportunité :
            un diagnostic honnête, un accompagnement concret et un réseau actif.
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-brand-deep/10 border-y border-brand-deep/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="group py-7 md:px-7 md:first:pl-0 md:last:pr-0">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gray text-brand-turquoise transition group-hover:bg-brand-turquoise group-hover:text-white">
                  <PublicIcon name={pillar.icon} className="h-5 w-5" />
                </span>
                <span className="font-heading text-sm font-bold text-brand-deep/20">0{index + 1}</span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-deep/60">{pillar.text}</p>
            </div>
          ))}
        </div>

        <Link href="/poles" className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">
          Voir les six pôles en détail
          <PublicIcon name="arrow" className="h-4 w-4" />
        </Link>
      </section>

      {/* Parcours */}
      <section className="bg-brand-gray py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Le parcours</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
                De l'idée au suivi, sans saut dans le vide.
              </h2>
              <p className="mt-3 max-w-lg text-brand-deep/65">
                Chaque projet suit le même cadre lisible. Ce qui change, c'est le rythme, le pôle mobilisé
                et les personnes que nous mettons autour de la table.
              </p>
              <Link href="/parcours" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">
                Comprendre les 7 étapes
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
            </div>

            <ol className="grid gap-2 sm:grid-cols-2">
              {journey.map((step) => (
                <li key={step.number} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm">
                  <span className="font-heading text-sm font-extrabold text-brand-turquoise">{step.number}</span>
                  <div>
                    <p className="font-heading text-sm font-bold text-brand-deep">{step.title}</p>
                    <p className="mt-0.5 text-xs text-brand-deep/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">À chacun sa porte d'entrée</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            Vous êtes…
          </h2>
        </div>

        <div className="mt-8 divide-y divide-brand-deep/10 border-y border-brand-deep/10">
          {audiences.map((audience) => (
            <div key={audience.label} className="grid gap-4 py-6 md:grid-cols-[180px_1fr_auto] md:items-center md:gap-8">
              <span className="inline-flex w-fit items-center rounded-full bg-brand-gray px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-deep/60">
                {audience.label}
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-brand-deep">{audience.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-brand-deep/60">{audience.text}</p>
              </div>
              <Link
                href={audience.href}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline"
              >
                {audience.cta}
                <PublicIcon name="arrowUpRight" className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-brand-deep py-16 text-white lg:py-20">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, rgba(14,159,142,0.4) 0, transparent 40%), radial-gradient(circle at 88% 82%, rgba(245,183,0,0.24) 0, transparent 36%)",
          }}
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">Votre prochaine étape</p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "white" }}>
            Une idée n'avance jamais seule.
          </h2>
          <p className="mt-3 max-w-xl text-white/65">
            Prenez trois minutes pour la raconter. Nous ferons le premier pas avec vous.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/soumettre-projet"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Soumettre un projet
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/23560449070"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
            >
              <PublicIcon name="chat" className="h-4 w-4" />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
