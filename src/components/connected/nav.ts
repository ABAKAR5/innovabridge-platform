export type ConnectedNavItem = {
  href: string;
  label: string;
  icon: string;
};

// Strict role navigation: founders never see partner/admin entries, partners
// never see founder/admin entries.
export const FOUNDER_NAV: ConnectedNavItem[] = [
  { href: "/dashboard", label: "Tableau de bord", icon: "dashboard" },
  { href: "/dashboard/soumettre-projet", label: "Soumettre un projet", icon: "plus" },
  { href: "/dashboard/projets", label: "Catalogue des projets", icon: "catalog" },
  { href: "/dashboard/opportunites", label: "Opportunités", icon: "spark" },
  { href: "/dashboard/weekly", label: "Événements WEEKLY", icon: "calendar" },
];

export const PARTNER_NAV: ConnectedNavItem[] = [
  { href: "/partenaire", label: "Tableau de bord", icon: "dashboard" },
  { href: "/partenaire/projets", label: "Projets à découvrir", icon: "catalog" },
  { href: "/partenaire/opportunites", label: "Opportunités", icon: "spark" },
  { href: "/partenaire/weekly", label: "Événements WEEKLY", icon: "calendar" },
];
