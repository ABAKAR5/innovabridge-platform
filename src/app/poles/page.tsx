import Link from "next/link";
import { poles } from "@/lib/poles";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Nos pôles — INNOVA BRIDGE",
  description:
    "Six pôles complémentaires pour couvrir les besoins réels d'un projet : incubation, investissement, partenariats, laboratoire, académie et événements.",
};

export default function PolesPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(14,159,142,0.4) 0, transparent 38%), radial-gradient(circle at 88% 80%, rgba(245,183,0,0.22) 0, transparent 36%)",
          }}
        />
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 lg:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            Nos pôles
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="max-w-2xl font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: "white" }}>
              Six pôles.
              <br />
              Un seul parcours.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-white/65 lg:justify-self-end">
              L'accompagnement ne se résume pas à un guichet. Chaque projet mobilise un ou plusieurs pôles,
              selon ce dont il a réellement besoin à un moment donné.
            </p>
          </div>

          <nav aria-label="Index des pôles" className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {poles.map((pole, index) => (
              <Link
                key={pole.slug}
                href={`#${pole.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/70 transition hover:border-brand-turquoise hover:text-white"
              >
                <span className="font-heading text-[10px] text-brand-yellow">0{index + 1}</span>
                {pole.short}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Pole index */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Le détail</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Ce que chaque pôle apporte.
            </h2>
          </div>
          <p className="text-xs font-semibold text-brand-deep/45">6 pôles · 24 activités</p>
        </div>

        <div className="divide-y divide-brand-deep/10 border-y border-brand-deep/10">
          {poles.map((pole, index) => (
            <Link
              key={pole.slug}
              id={pole.slug}
              href={`/poles/${pole.slug}`}
              className="group grid scroll-mt-24 gap-4 py-6 transition md:grid-cols-[64px_1fr_auto] md:items-center md:gap-8"
            >
              <span className="font-heading text-2xl font-extrabold text-brand-deep/15 transition group-hover:text-brand-turquoise">
                0{index + 1}
              </span>

              <div className="grid gap-3 md:grid-cols-[1fr_0.9fr] md:items-center md:gap-8">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gray text-brand-deep transition group-hover:bg-brand-turquoise group-hover:text-white">
                    <PublicIcon name={pole.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-brand-deep sm:text-lg">{pole.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand-turquoise">{pole.tagline}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-brand-deep/60">{pole.description}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep/45 transition group-hover:text-brand-turquoise">
                Explorer
                <PublicIcon name="arrowUpRight" className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Orientation */}
      <section className="border-y border-brand-deep/5 bg-brand-gray py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm">
              <PublicIcon name="compass" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-deep">Vous ne savez pas quel pôle choisir ?</h2>
              <p className="mt-1 max-w-2xl text-sm text-brand-deep/60">
                C'est normal : c'est notre travail de vous orienter. Soumettez votre projet, nous analysons
                vos besoins et mobilisons le ou les pôles adaptés.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/soumettre-projet"
              className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-turquoise"
            >
              Soumettre un projet
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/parcours"
              className="inline-flex items-center gap-2 rounded-full border border-brand-deep/15 px-5 py-2.5 text-sm font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
            >
              Voir le parcours
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
