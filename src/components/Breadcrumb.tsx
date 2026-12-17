"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const labels: Record<string, string> = {
  admin: "Administration",
  dashboard: "Tableau de bord",
  partenaire: "Espace partenaire",
  projets: "Projets",
  poles: "Pôles",
  weekly: "WEEKLY",
  contact: "Contact",
  opportunites: "Opportunités",
  utilisateurs: "Utilisateurs",
  partenaires: "Partenaires",
  audit: "Audit",
  kpi: "KPI",
  messages: "Messages",
  parcours: "Parcours",
};

// Admin sections use the same wording as the sidebar so the breadcrumb and the
// navigation always stay consistent.
const adminSections: Record<string, string> = {
  "/admin": "Vue d'ensemble",
  "/admin/projets": "Projets & Candidatures",
  "/admin/evenements": "Événements WEEKLY",
  "/admin/partenaires": "Partenaires & Mises en relation",
  "/admin/opportunites": "Opportunités & Actualités",
  "/admin/messages": "Messagerie Contact",
  "/admin/utilisateurs": "Utilisateurs & Rôles",
  "/admin/audit": "Journal d'Audit",
  "/admin/profil": "Mon profil",
};

// Label shown for the segment after an admin section (e.g. /admin/projets/[id]).
const adminDetailLabels: Record<string, string> = {
  "/admin/projets": "Fiche projet",
  "/admin/evenements": "Fiche événement",
};

type Crumb = { href: string; label: string };

function adminCrumbs(pathname: string): Crumb[] {
  if (pathname === "/admin") {
    // On the overview the workspace name doubles as the page parent, so the
    // breadcrumb reads "Administration / Vue d'ensemble" instead of repeating
    // the page title on its own.
    return [
      { href: "/admin", label: "Administration" },
      { href: "/admin", label: adminSections["/admin"] },
    ];
  }

  // Inside the admin area, "Accueil" must stay in the admin workspace instead
  // of sending the user back to the public homepage.
  const crumbs: Crumb[] = [{ href: "/admin", label: "Accueil" }];

  const section = Object.keys(adminSections)
    .filter((href) => href !== "/admin" && (pathname === href || pathname.startsWith(`${href}/`)))
    .sort((a, b) => b.length - a.length)[0];

  if (!section) return crumbs;

  crumbs.push({ href: section, label: adminSections[section] });

  if (pathname !== section) {
    crumbs.push({
      href: pathname,
      label: adminDetailLabels[section] || "Détail",
    });
  }

  return crumbs;
}

function publicCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  return [
    { href: "/", label: "Accueil" },
    ...segments.map((seg, i) => ({
      href: "/" + segments.slice(0, i + 1).join("/"),
      label: labels[seg] || seg.charAt(0).toUpperCase() + seg.slice(1),
    })),
  ];
}

export default function Breadcrumb() {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (pathname === "/" || pathname === "/admin/login") return null;

  const crumbs = isAdmin ? adminCrumbs(pathname) : publicCrumbs(pathname);

  return (
    <nav
      className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-deep/60"
      aria-label="Fil d'Ariane"
    >
      {crumbs.map((c, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={`${c.href}-${i}`} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden>/</span>}
            {isLast ? (
              <span className="font-semibold text-brand-deep" aria-current="page">
                {c.label}
              </span>
            ) : (
              <Link href={c.href} className="hover:text-brand-turquoise">
                {c.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
