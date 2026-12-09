import type { PublicIconName } from "@/components/public/PublicIcon";

export type PoleData = {
  slug: string;
  name: string;
  short: string;
  description: string;
  tagline: string;
  audience: string[];
  outcome: string;
  activities: string[];
  color: string;
  icon: PublicIconName;
};

export const poles: PoleData[] = [
  {
    slug: "incubation",
    name: "INNOVA INCUBATION",
    short: "Incubation",
    description: "Analyse des idées, étude de faisabilité, plan d'affaires, suivi du projet.",
    tagline: "Passer de l'intuition à un dossier qui tient debout.",
    audience: [
      "Porteurs d'idées au stade initial",
      "Étudiants et jeunes diplômés",
      "Petites activités qui veulent se structurer",
    ],
    outcome: "Un diagnostic clair, un modèle économique lisible et un plan d'action priorisé.",
    activities: [
      "Analyse et qualification des idées soumises",
      "Étude de faisabilité technique et économique",
      "Rédaction du plan d'affaires",
      "Suivi et accompagnement du projet dans la durée",
    ],
    color: "#0B1F4B",
    icon: "compass",
  },
  {
    slug: "invest",
    name: "INNOVA INVEST",
    short: "Investissement",
    description: "Préparation des dossiers, recherche de partenaires financiers, rencontres avec des investisseurs.",
    tagline: "Préparer le projet à parler aux financeurs.",
    audience: [
      "Projets avec prototype ou premières ventes",
      "Entreprises en croissance",
      "Porteurs en recherche de financement",
    ],
    outcome: "Un dossier de présentation solide et des rencontres ciblées avec des partenaires financiers.",
    activities: [
      "Préparation des dossiers de présentation",
      "Recherche de partenaires financiers",
      "Organisation de rencontres avec des investisseurs",
      "Coaching pour le pitch",
    ],
    color: "#0E9F8E",
    icon: "briefcase",
  },
  {
    slug: "partners",
    name: "INNOVA PARTNERS",
    short: "Partenaires",
    description: "Réseau de partenaires publics, privés, académiques et internationaux.",
    tagline: "Ouvrir le projet à ceux qui peuvent l'accélérer.",
    audience: [
      "Startups et PME",
      "Universités et centres de recherche",
      "Acteurs publics et ONG",
    ],
    outcome: "Un réseau qualifié et des collaborations formalisées autour du projet.",
    activities: [
      "Mise en relation avec des partenaires publics et privés",
      "Collaboration avec les universités et centres de recherche",
      "Partenariats avec des ONG et institutions internationales",
      "Animation du réseau de partenaires",
    ],
    color: "#0B1F4B",
    icon: "users",
  },
  {
    slug: "lab",
    name: "INNOVA LAB",
    short: "Lab",
    description: "Valorisation des inventions et des recherches, démonstrations, mise en relation avec des experts.",
    tagline: "Donner de la valeur aux inventions et aux recherches.",
    audience: [
      "Inventeurs et chercheurs",
      "Étudiants en sciences et techniques",
      "Entreprises avec un besoin d'innovation",
    ],
    outcome: "Une démonstration, un avis d'expert et une orientation vers la protection et l'industrialisation.",
    activities: [
      "Valorisation des inventions et recherches",
      "Organisation de démonstrations",
      "Mise en relation avec des experts techniques",
      "Accompagnement à la propriété intellectuelle (orientation)",
    ],
    color: "#0E9F8E",
    icon: "spark",
  },
  {
    slug: "academy",
    name: "INNOVA ACADEMY",
    short: "Académie",
    description: "Formations entrepreneuriales, gestion de projets, marketing, outils numériques.",
    tagline: "Apprendre ce qui manque pour avancer.",
    audience: [
      "Porteurs de projets",
      "Équipes entrepreneuriales",
      "Organisations qui forment leurs talents",
    ],
    outcome: "Des compétences pratiques en gestion, marketing et outils numériques, applicables immédiatement.",
    activities: [
      "Formations entrepreneuriales",
      "Gestion de projets",
      "Marketing et communication",
      "Outils numériques et digitalisation",
    ],
    color: "#0B1F4B",
    icon: "layers",
  },
  {
    slug: "events",
    name: "INNOVA EVENTS",
    short: "Événements",
    description: "INNOVA BRIDGE WEEKLY, conférences, forums, concours de projets.",
    tagline: "Faire rencontrer les projets et les gens.",
    audience: [
      "Toute la communauté entrepreneuriale",
      "Partenaires et institutions",
      "Curieux et étudiants",
    ],
    outcome: "Des rencontres régulières, un projet mis en lumière et des connexions concrètes.",
    activities: [
      "INNOVA BRIDGE WEEKLY (hebdomadaire)",
      "Conférences et forums",
      "Concours de projets",
      "Ateliers de réseautage",
    ],
    color: "#0E9F8E",
    icon: "calendar",
  },
];

export function getPole(slug: string) {
  return poles.find((p) => p.slug === slug);
}
