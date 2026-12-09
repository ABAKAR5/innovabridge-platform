import Link from "next/link";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Partenaires — INNOVA BRIDGE",
  description:
    "Entreprises, banques, universités, collectivités et ONG : rejoignez le réseau INNOVA BRIDGE et rencontrez des projets qualifiés à Abéché.",
};

const reasons = [
  {
    icon: "layers" as const,
    title: "Des projets qualifiés",
    text: "Chaque projet est accueilli, évalué et orienté avant d'être présenté. Vous ne perdez pas de temps sur des dossiers illisibles.",
  },
  {
    icon: "users" as const,
    title: "Des rencontres utiles",
    text: "Les WEEKLY et les mises en relation créent un cadre concret pour rencontrer les porteurs et les autres partenaires.",
  },
  {
    icon: "spark" as const,
    title: "Un ancrage local",
    text: "Contribuez à un écosystème entrepreneurial à Abéché, avec des projets qui répondent à des besoins réels du territoire.",
  },
];

const profiles = [
  {
    label: "Entreprises & banques",
    text: "Financement, mentorat, accès à des compétences ou débouchés commerciaux.",
  },
  {
    label: "Universités & recherche",
    text: "Valorisation de travaux, stages, projets étudiants et collaboration technique.",
  },
  {
    label: "Institutions & ONG",
    text: "Programmes d'appui, inclusion, développement local et mise en réseau.",
  },
];

const process = [
  { number: "01", title: "Créez votre compte", text: "Choisissez le profil Partenaire / Institution lors de l'inscription." },
  { number: "02", title: "Présentez votre organisation", text: "Type d'acteur, domaines d'intérêt et ce que vous pouvez apporter." },
  { number: "03", title: "Échangeons", text: "Nous clarifions les attentes et les modalités de collaboration." },
  { number: "04", title: "Rencontrez les projets", text: "Mises en relation cadrées et participation aux événements." },
];

export default function PartnersPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 15%, rgba(14,159,142,0.4) 0, transparent 40%), radial-gradient(circle at 90% 85%, rgba(245,183,0,0.24) 0, transparent 38%)",
          }}
        />
        <div aria-hidden className="absolute -right-24 top-10 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              Partenaires
            </p>
            <h1 className="mt-5 max-w-2xl font-heading text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Rejoignez ceux qui font avancer les projets.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
              Entreprises, banques, universités, collectivités et ONG : le réseau INNOVA BRIDGE relie
              vos moyens aux projets qui en ont besoin, à Abéché et au-delà.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/inscription"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-3 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5"
              >
                Créer un compte partenaire
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
              >
                Nous écrire d'abord
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <PublicIcon name="briefcase" className="h-7 w-7 text-brand-yellow" />
            <p className="mt-3 font-heading text-lg font-bold">Ce que vous apportez compte autant que ce que vous cherchez.</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {["Financement ou co-financement", "Mentorat et compétences", "Débouchés et marchés", "Programmes et institutions"].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/20 text-brand-turquoise">
                    <PublicIcon name="check" className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Pourquoi rejoindre</p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            Un réseau qui travaille, pas un annuaire.
          </h2>
        </div>
        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {reasons.map((reason, index) => (
            <div key={reason.title} className="border-t-2 border-brand-deep/10 pt-5 transition hover:border-brand-turquoise">
              <div className="flex items-center justify-between">
                <PublicIcon name={reason.icon} className="h-6 w-6 text-brand-turquoise" />
                <span className="font-heading text-xs font-bold text-brand-deep/20">0{index + 1}</span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-deep/60">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Profiles + process */}
      <section className="border-y border-brand-deep/5 bg-brand-gray py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Qui peut rejoindre</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Trois profils, une même logique.
            </h2>
            <div className="mt-7 divide-y divide-brand-deep/10 border-y border-brand-deep/10">
              {profiles.map((profile) => (
                <div key={profile.label} className="py-4">
                  <h3 className="font-heading text-base font-bold text-brand-deep">{profile.label}</h3>
                  <p className="mt-1 text-sm text-brand-deep/55">{profile.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Comment ça marche</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Quatre étapes, sans formulaire interminable.
            </h2>
            <ol className="mt-7 space-y-4">
              {process.map((step) => (
                <li key={step.number} className="flex gap-4 rounded-xl bg-white p-4 shadow-sm">
                  <span className="font-heading text-sm font-extrabold text-brand-turquoise">{step.number}</span>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-brand-deep">{step.title}</h3>
                    <p className="mt-0.5 text-xs text-brand-deep/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Honest network note + CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="grid gap-6 rounded-2xl bg-brand-deep p-7 text-white sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-4">
            <PublicIcon name="users" className="mt-0.5 h-6 w-6 shrink-0 text-brand-yellow" />
            <div>
              <h2 className="font-heading text-xl font-bold">Le réseau se construit avec ses membres.</h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-white/60">
                Nous n'affichons pas de logos sans autorisation. Les partenaires validés sont présentés au fur
                et à mesure de leur accord. Votre organisation peut être parmi les premiers.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/inscription"
              className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5"
            >
              Devenir partenaire
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link
              href="/opportunites"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
            >
              Voir les opportunités
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
