import Link from "next/link";
import PublicIcon from "@/components/public/PublicIcon";

export const metadata = {
  title: "Parcours d'accompagnement — INNOVA BRIDGE",
  description:
    "Sept étapes, quatre phases et des critères publics pour comprendre comment un projet est accueilli, orienté, accompagné et suivi chez INNOVA BRIDGE.",
};

const phases = [
  {
    label: "Accueillir",
    subtitle: "Comprendre avant de promettre.",
    steps: [
      {
        number: 1,
        title: "Réception du projet",
        text: "Vous décrivez l'idée, le problème résolu et le besoin principal via un formulaire court. Aucun document compliqué n'est exigé au départ.",
      },
      {
        number: 2,
        title: "Évaluation de la maturité et des besoins",
        text: "Nous regardons le stade d'avancement, les ressources disponibles, les blocages et ce qui manque réellement pour avancer.",
      },
    ],
  },
  {
    label: "Orienter",
    subtitle: "Le bon pôle, au bon moment.",
    steps: [
      {
        number: 3,
        title: "Orientation vers le bon pôle",
        text: "Le projet est confié au pôle le plus pertinent. Selon les besoins, plusieurs pôles peuvent être mobilisés en complémentarité.",
      },
      {
        number: 4,
        title: "Accompagnement adapté",
        text: "Faisabilité, modèle économique, compétences, démonstration ou préparation de dossier : le travail s'adapte au projet, pas l'inverse.",
      },
    ],
  },
  {
    label: "Connecter",
    subtitle: "Des rencontres préparées, pas improvisées.",
    steps: [
      {
        number: 5,
        title: "Mise en relation avec partenaires, experts ou financeurs",
        text: "Nous identifions les interlocuteurs utiles et préparons la rencontre : objet clair, attentes définies, suivi prévu.",
      },
      {
        number: 6,
        title: "Présentation lors d'un événement",
        text: "Avec l'accord écrit du porteur, le projet peut être présenté lors d'un INNOVA BRIDGE WEEKLY pour être challengé et connecté.",
      },
    ],
  },
  {
    label: "Suivre",
    subtitle: "Garder une trace de ce qui avance.",
    steps: [
      {
        number: 7,
        title: "Suivi et documentation des résultats",
        text: "Les étapes franchies, les retours obtenus et les résultats sont consignés. Cela permet d'ajuster l'accompagnement et de rendre compte.",
      },
    ],
  },
];

const criteria = [
  {
    label: "Utilité",
    text: "Le projet répond à un besoin réel et identifiable pour une communauté, un marché ou un territoire.",
  },
  {
    label: "Maturité",
    text: "Le stade d'avancement est suffisant pour que l'accompagnement produise un effet concret.",
  },
  {
    label: "Faisabilité",
    text: "Les moyens techniques, humains et financiers mobilisables sont réalistes au regard du contexte.",
  },
  {
    label: "Intérêt pour l'audience",
    text: "Le projet apporte quelque chose à la communauté INNOVA BRIDGE : apprentissage, modèle, démonstration.",
  },
  {
    label: "Engagement du porteur",
    text: "Le porteur est disponible, ouvert aux retours et prêt à fournir l'effort nécessaire entre deux rencontres.",
  },
];

export default function ParcoursPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14 lg:py-20">
          <p aria-hidden className="hidden font-heading text-[10rem] font-extrabold leading-none tracking-tighter text-brand-deep/10 lg:block">
            07
          </p>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Le parcours</p>
            <h1 className="mt-2 max-w-3xl font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-brand-deep sm:text-5xl lg:text-6xl">
              De l'idée au projet accompagné, en sept étapes.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-deep/65">
              Un cadre unique, lisible et documenté. Chaque projet sait où il en est, ce qui est attendu
              et ce qui se passe ensuite.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/soumettre-projet"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-deep px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-turquoise"
              >
                Démarrer mon parcours
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
              <a
                href="#criteres"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-deep/15 bg-white px-6 py-3 text-sm font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
              >
                Voir les critères
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grouped timeline */}
      <section className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
        <div className="space-y-12 lg:space-y-16">
          {phases.map((phase, phaseIndex) => (
            <div key={phase.label} className="grid gap-6 md:grid-cols-[210px_1fr] md:gap-10">
              <div className="md:sticky md:top-24 md:self-start">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-turquoise">
                  Phase 0{phaseIndex + 1}
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-brand-deep">{phase.label}</h2>
                <p className="mt-1 text-sm text-brand-deep/50">{phase.subtitle}</p>
              </div>

              <ol className="relative space-y-5 border-l border-brand-deep/10 pl-6 sm:pl-8">
                {phase.steps.map((step) => (
                  <li key={step.number} className="relative">
                    <span className="absolute -left-[2.55rem] top-0 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-brand-turquoise font-heading text-[10px] font-bold text-white sm:-left-[3.05rem]">
                      {step.number}
                    </span>
                    <div className="rounded-2xl border border-brand-deep/5 bg-white p-5 shadow-sm">
                      <h3 className="font-heading text-base font-bold text-brand-deep">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-brand-deep/60">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Criteria */}
      <section id="criteres" className="scroll-mt-24 border-y border-brand-deep/5 bg-brand-gray py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Sélection</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Cinq critères, expliqués.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-deep/60">
              Ces critères ne sont pas un filtre secret. Ils servent à décider si le projet est prêt pour
              l'accompagnement proposé, et à identifier ce qu'il faut renforcer avant.
            </p>
            <div className="mt-6 rounded-xl border border-brand-yellow/40 bg-brand-yellow/10 p-4 text-sm text-brand-deep/70">
              <p className="font-semibold text-brand-deep">Un critère n'est pas un verdict.</p>
              <p className="mt-1">Un projet non retenu à un moment donné peut être retravaillé et soumis à nouveau.</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {criteria.map((criterion, index) => (
              <div key={criterion.label} className="rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-brand-deep">{criterion.label}</h3>
                  <span className="font-heading text-sm font-bold text-brand-deep/15">0{index + 1}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-deep/55">{criterion.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: "shield" as const,
              title: "Confidentialité",
              text: "Chaque projet est traité avec discrétion. Rien n'est publié sans consentement explicite.",
            },
            {
              icon: "file" as const,
              title: "Pas de garantie de financement",
              text: "Nous facilitons l'accès aux bonnes personnes, mais nous ne promettons pas de financement.",
            },
            {
              icon: "check" as const,
              title: "Accueil gratuit",
              text: "L'inscription, la réception des projets et l'orientation générale ne sont pas payantes.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-brand-deep/10 pt-5">
              <PublicIcon name={item.icon} className="h-5 w-5 text-brand-turquoise" />
              <h2 className="mt-3 font-heading text-base font-bold text-brand-deep">{item.title}</h2>
              <p className="mt-1 text-sm text-brand-deep/55">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-brand-deep p-7 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-xl font-bold" style={{ color: "white" }}>Prêt à franchir la première étape ?</h2>
            <p className="mt-1 text-sm text-white/60">Le formulaire prend environ trois minutes. Aucun engagement.</p>
          </div>
          <Link
            href="/soumettre-projet"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep transition hover:-translate-y-0.5"
          >
            Soumettre mon projet
            <PublicIcon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
