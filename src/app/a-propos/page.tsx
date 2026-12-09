import Image from "next/image";
import Link from "next/link";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "À propos — INNOVA BRIDGE",
  description:
    "INNOVA BRIDGE est né à Abéché pour combler un vide : des idées à fort potentiel sans accompagnement, sans réseau et sans accès aux financements.",
};

const commitments = [
  {
    title: "Confidentialité stricte",
    text: "Les projets, les documents et les coordonnées des porteurs ne circulent jamais sans accord explicite.",
  },
  {
    title: "Critères transparents",
    text: "Utilité, maturité, faisabilité, intérêt pour l'audience et engagement du porteur : la sélection est expliquée.",
  },
  {
    title: "Aucune fausse promesse",
    text: "Nous ne garantissons pas de financement et nous ne collectons pas de fonds pour des tiers.",
  },
  {
    title: "Gratuité de l'accueil",
    text: "L'inscription, la réception d'un projet et l'orientation générale restent gratuites.",
  },
  {
    title: "Traitement équitable",
    text: "Chaque dossier est étudié avec la même grille, quel que soit le profil ou la taille du projet.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Photo hero */}
      <section className="relative isolate overflow-hidden bg-brand-deep text-white">
        <Image
          src="/images/apropos_img.jpeg"
          alt="Rencontre et travail d'équipe autour de projets à Abéché"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-brand-deep via-brand-deep/80 to-brand-deep/25" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(14,159,142,0.35),transparent_45%)]" />

        <div className="relative mx-auto flex min-h-[420px] max-w-7xl flex-col justify-end px-4 py-14 lg:min-h-[500px] lg:py-20">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            Qui sommes-nous
          </p>
          <h1 className="mt-5 max-w-3xl font-heading text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: "white" }}>
            Un pont entre les idées et les moyens de les réaliser.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
            INNOVA BRIDGE est une plateforme d'accompagnement et de mise en relation née à Abéché,
            au Tchad. Nous travaillons avec celles et ceux qui construisent, pas seulement ceux qui parlent.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold text-white/55">
            <span className="inline-flex items-center gap-1.5">
              <PublicIcon name="pin" className="h-3.5 w-3.5 text-brand-turquoise" /> Abéché, Tchad
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PublicIcon name="users" className="h-3.5 w-3.5 text-brand-turquoise" /> Porteurs, partenaires, institutions
            </span>
          </p>
        </div>
      </section>

      {/* Le constat */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Le constat</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">
              Beaucoup d'idées. Trop peu de ponts.
            </h2>
          </div>
          <blockquote className="border-l-2 border-brand-yellow pl-5 lg:pl-8">
            <p className="font-heading text-xl font-semibold leading-relaxed text-brand-deep sm:text-2xl">
              « De nombreuses idées et projets à fort potentiel restent sans accompagnement, sans accès
              aux compétences, aux ressources ni aux opportunités de financement. »
            </p>
            <footer className="mt-4 text-sm text-brand-deep/55">
              C'est ce vide qu'INNOVA BRIDGE a été créé pour combler, à Abéché et au-delà.
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Notre réponse */}
      <section className="border-y border-brand-deep/5 bg-brand-gray py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Notre réponse</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Accueillir, structurer, connecter.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-deep/60">
              Une plateforme qui prend le projet au sérieux dès le premier message, sans jargon et sans
              faire miroiter ce qui n'existe pas.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-base leading-relaxed text-brand-deep/75">
              INNOVA BRIDGE accueille, analyse, accompagne et met en relation les porteurs de projets avec
              les partenaires, experts et investisseurs adaptés, dans un cadre confidentiel et transparent.
            </p>
            <p className="text-base leading-relaxed text-brand-deep/75">
              L'accompagnement s'organise autour de six pôles complémentaires - incubation, investissement,
              partenariats, laboratoire, académie et événements - pour couvrir les besoins réels d'un projet,
              du premier diagnostic au suivi des résultats.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: "file" as const, label: "Un dossier lisible", text: "Un diagnostic partagé, pas un verdict." },
                { icon: "users" as const, label: "Un réseau actif", text: "Des personnes qui peuvent agir." },
                { icon: "shield" as const, label: "Un cadre sûr", text: "Confidentialité et consentement." },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-white p-4 shadow-sm">
                  <PublicIcon name={item.icon} className="h-5 w-5 text-brand-turquoise" />
                  <p className="mt-3 font-heading text-sm font-bold text-brand-deep">{item.label}</p>
                  <p className="mt-1 text-xs text-brand-deep/55">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div className="grid overflow-hidden rounded-3xl lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden bg-brand-deep p-8 text-white sm:p-10 lg:p-12">
            <div
              aria-hidden
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 85% 15%, rgba(14,159,142,0.35) 0, transparent 42%), radial-gradient(circle at 10% 90%, rgba(245,183,0,0.18) 0, transparent 40%)",
              }}
            />
            <div className="relative">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-yellow">Vision</p>
              <p className="mt-4 max-w-lg font-heading text-2xl font-bold leading-snug sm:text-3xl">
                Devenir une référence en Afrique dans la valorisation des talents et la création d'opportunités.
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
                Pas une vitrine de plus : un écosystème où les projets locaux trouvent les moyens de grandir
                et où les partenaires trouvent des initiatives crédibles.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between bg-brand-yellow p-8 text-brand-deep sm:p-10 lg:p-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-deep/60">Mission</p>
              <p className="mt-4 font-heading text-xl font-bold leading-snug sm:text-2xl">
                Identifier, accueillir, valoriser et accompagner les porteurs de projets.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-brand-deep/70">
                Faciliter leur accès aux compétences, aux ressources, aux partenaires et aux opportunités
                de financement - avec méthode et honnêteté.
              </p>
            </div>
            <Link href="/parcours" className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-brand-deep hover:underline">
              Voir le parcours d'accompagnement
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="mx-auto max-w-7xl px-4 pb-16 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Nos engagements</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Ce que nous nous interdisons.
            </h2>
            <p className="mt-3 max-w-sm text-sm text-brand-deep/60">
              La confiance se construit sur des règles claires. Voici celles qui encadrent chaque projet.
            </p>
          </div>
          <ol className="divide-y divide-brand-deep/10 border-y border-brand-deep/10">
            {commitments.map((item, index) => (
              <li key={item.title} className="flex gap-4 py-5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/10 text-brand-turquoise">
                  <PublicIcon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-brand-deep">
                    <span className="mr-2 text-brand-deep/30">0{index + 1}</span>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-deep/60">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Accessibilité */}
      <section className="border-y border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-turquoise shadow-sm">
              <PublicIcon name="compass" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-lg font-bold text-brand-deep">Accessible, y compris en connexion lente.</h2>
              <p className="mt-1 max-w-2xl text-sm text-brand-deep/60">
                La plateforme est pensée pour le mobile et les réseaux 3G. Les WEEKLY sont gratuits sur
                inscription au lancement, et chaque édition précise ses conditions d'accès.
              </p>
            </div>
          </div>
          <Link href="/weekly" className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">
            Découvrir le WEEKLY
            <PublicIcon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
