export type AdminNavItem = {
  href: string;
  label: string;
  icon: string;
};

// Single source of truth for the admin sidebar: exactly the 8 admin sections,
// rendered directly (no collapsed submenu, no founder entries).
export const ADMIN_NAV: AdminNavItem[] = [
  { href: "/admin", label: "Vue d'ensemble", icon: "overview" },
  { href: "/admin/projets", label: "Projets & Candidatures", icon: "projects" },
  { href: "/admin/evenements", label: "Événements WEEKLY", icon: "calendar" },
  { href: "/admin/partenaires", label: "Partenaires & Mises en relation", icon: "handshake" },
  { href: "/admin/opportunites", label: "Opportunités & Actualités", icon: "spark" },
  { href: "/admin/messages", label: "Messagerie Contact", icon: "mail" },
  { href: "/admin/utilisateurs", label: "Utilisateurs & Rôles", icon: "users" },
  { href: "/admin/audit", label: "Journal d'Audit", icon: "audit" },
];
