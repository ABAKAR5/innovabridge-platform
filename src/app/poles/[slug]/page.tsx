import Link from "next/link";
import { notFound } from "next/navigation";
import { getPole, poles } from "@/lib/poles";
import PublicIcon from "@/components/public/PublicIcon";

export function generateStaticParams() {
  return poles.map((pole) => ({ slug: pole.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pole = getPole(slug);
  if (!pole) return { title: "Pôle introuvable — INNOVA BRIDGE" };
  return {
    title: `${pole.name} — INNOVA BRIDGE`,
    description: pole.tagline,
  };
}

export default async function PolePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pole = getPole(slug);
  if (!pole) notFound();

  const index = poles.findIndex((item) => item.slug === pole.slug);
  const previous = poles[(index - 1 + poles.length) % poles.length];
  const next = poles[(index + 1) % poles.length];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: `radial-gradient(circle at 12% 15%, ${pole.color}66 0, transparent 42%), radial-gradient(circle at 92% 88%, rgba(245,183,0,0.22) 0, transparent 38%)`,
          }}
        />
        <div aria-hidden className="absolute -right-20 top-10 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl px-4 py-12 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/poles"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/55 transition hover:text-white"
            >
              <span aria-hidden>←</span> Tous les pôles
            </Link>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/35">
              Pôle 0{index + 1} / 0{poles.length}
            </span>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-brand-yellow">
                <PublicIcon name={pole.icon} className="h-6 w-6" />
              </span>
              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {pole.name}
              </h1>
              <p className="mt-4 max-w-xl font-heading text-lg font-semibold text-brand-yellow sm:text-xl">
                {pole.tagline}
              </p>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/65 lg:justify-self-end">{pole.description}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/soumettre-projet"
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5"
            >
              Soumettre un projet
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/23560449070"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <PublicIcon name="chat" className="h-4 w-4" />
              Poser une question
            </a>
          </div>
        </div>
      </section>

      {/* Activities + aside */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Ce que nous faisons</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">
              Les activités de ce pôle.
            </h2>
            <ol className="mt-7 divide-y divide-brand-deep/10 border-y border-brand-deep/10">
              {pole.activities.map((activity, activityIndex) => (
                <li key={activity} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/10 font-heading text-[11px] font-bold text-brand-turquoise">
                    {String(activityIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-medium text-brand-deep/75 sm:text-base">{activity}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/10 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-deep/45">Le résultat attendu</p>
              <p className="mt-2 font-heading text-base font-bold leading-snug text-brand-deep">{pole.outcome}</p>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-brand-deep/5 bg-brand-gray p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-turquoise">Pour qui ?</p>
              <ul className="mt-4 space-y-3">
                {pole.audience.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-brand-deep/70">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-turquoise shadow-sm">
                      <PublicIcon name="check" className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-brand-deep p-6 text-white">
              <PublicIcon name="shield" className="h-6 w-6 text-brand-yellow" />
              <p className="mt-3 font-heading text-base font-bold">Un échange confidentiel.</p>
              <p className="mt-1 text-sm leading-relaxed text-white/60">
                Ce que vous partagez reste entre vous et l'équipe INNOVA BRIDGE. Aucune diffusion sans votre accord.
              </p>
              <Link href="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-yellow hover:underline">
                Nous contacter
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Prev / next */}
      <section className="border-t border-brand-deep/10">
        <div className="mx-auto grid max-w-7xl gap-px px-4 py-10 sm:grid-cols-2">
          <Link href={`/poles/${previous.slug}`} className="group py-4 sm:pr-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-deep/40">Pôle précédent</p>
            <p className="mt-1.5 inline-flex items-center gap-2 font-heading text-lg font-bold text-brand-deep transition group-hover:text-brand-turquoise">
              <span aria-hidden>←</span> {previous.name}
            </p>
          </Link>
          <Link href={`/poles/${next.slug}`} className="group py-4 sm:pl-8 sm:text-right">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-deep/40">Pôle suivant</p>
            <p className="mt-1.5 inline-flex items-center gap-2 font-heading text-lg font-bold text-brand-deep transition group-hover:text-brand-turquoise">
              {next.name} <span aria-hidden>→</span>
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
