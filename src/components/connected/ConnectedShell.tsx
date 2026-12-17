"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ADMIN_NAV } from "@/components/admin/admin-nav";
import { NavIcon } from "@/components/connected/NavIcon";
import { FOUNDER_NAV, PARTNER_NAV, type ConnectedNavItem } from "@/components/connected/nav";
import { homeForRole, roleLabel } from "@/lib/roles";

type Section = "founder" | "partner" | "admin";

const SECTION_META: Record<Section, { eyebrow: string; title: string; home: string; nav: ConnectedNavItem[] }> = {
  founder: {
    eyebrow: "Espace porteur",
    title: "Mon parcours",
    home: "/dashboard",
    nav: FOUNDER_NAV,
  },
  partner: {
    eyebrow: "Espace partenaire",
    title: "Mes opportunités",
    home: "/partenaire",
    nav: PARTNER_NAV,
  },
  admin: {
    eyebrow: "Administration",
    title: "Pilotage",
    home: "/admin",
    nav: ADMIN_NAV,
  },
};

const ROLE_TONE: Record<string, string> = {
  ADMIN: "bg-brand-deep text-white ring-brand-deep/10",
  PARTNER: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
  FOUNDER: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  VISITOR: "bg-slate-100 text-slate-600 ring-slate-200",
};

function sectionForPath(pathname: string, role?: string): Section {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return "admin";
  if (pathname === "/partenaire" || pathname.startsWith("/partenaire/")) return "partner";

  // Shared member pages such as /projets keep the navigation of the signed-in
  // role instead of falling back to the founder menu.
  if (role === "PARTNER") return "partner";
  if (role === "ADMIN") return "admin";
  return "founder";
}

function isActive(pathname: string, href: string): boolean {
  // Role home entries are only active on their exact page; section entries
  // stay active on their detail routes.
  if (href === "/admin" || href === "/dashboard" || href === "/partenaire") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function ConnectedShell({
  children,
  role: initialRole,
}: {
  children: React.ReactNode;
  role?: string;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const role = (session?.user as { role?: string } | undefined)?.role ?? initialRole;
  const section = sectionForPath(pathname, role);
  const meta = SECTION_META[section];
  const name = session?.user?.name || "Utilisateur";
  const initial = name.charAt(0).toUpperCase();
  const roleHome = homeForRole(role);
  const homeHref = roleHome === "/" ? meta.home : roleHome;
  const roleBadgeClass = ROLE_TONE[role ?? ""] ?? ROLE_TONE.VISITOR;

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  function navItems(closeOnNavigate = false) {
    return meta.nav.map((item) => {
      const active = isActive(pathname, item.href);
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={closeOnNavigate ? () => setDrawerOpen(false) : undefined}
          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
            active
              ? "bg-white font-semibold text-brand-deep shadow-sm"
              : "text-white/75 hover:bg-white/10 hover:text-white"
          }`}
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
              active
                ? "bg-brand-turquoise/10 text-brand-turquoise"
                : "bg-white/5 text-white/65 group-hover:text-white"
            }`}
          >
            <NavIcon name={item.icon} className="h-4 w-4" />
          </span>
          <span className="min-w-0 leading-snug">{item.label}</span>
        </Link>
      );
    });
  }

  return (
    <div className="min-h-screen bg-[#F3F6FA] text-brand-deep">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="flex h-18 items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-brand-deep transition hover:bg-slate-50 lg:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={drawerOpen}
              aria-controls="connected-mobile-nav"
            >
              <NavIcon name="menu" className="h-5 w-5" />
            </button>

            <Link
              href={homeHref}
              className="flex min-w-0 items-center gap-2.5"
              aria-label={`INNOVA BRIDGE - ${meta.eyebrow}`}
            >
              <Image
                src="/logo/logo-icon.webp"
                alt="Icône INNOVA BRIDGE - pont et Afrique"
                width={538}
                height={382}
                priority
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span className="hidden flex-col font-heading text-base font-extrabold leading-[0.95] tracking-tight text-[#0B1F4B] sm:flex">
                <span>INNOVA</span>
                <span className="text-[#0E9F8E]">BRIDGE</span>
              </span>
            </Link>

            <span className="hidden h-6 w-px bg-slate-200 lg:block" aria-hidden />
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 lg:inline">
              {meta.eyebrow}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-brand-deep md:inline-flex"
            >
              <NavIcon name="external" className="h-3.5 w-3.5" />
              Voir le site public
            </Link>

            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            <span className="hidden h-6 w-px bg-slate-200 md:block" aria-hidden />

            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href={section === "admin" ? "/admin/profil" : homeHref}
                title={name}
                className="max-w-[180px] truncate text-sm font-semibold text-brand-deep hover:text-brand-turquoise xl:max-w-none"
              >
                {name}
              </Link>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${roleBadgeClass}`}
              >
                {roleLabel(role)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-deep/30 hover:text-brand-deep"
            >
              <NavIcon name="logout" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-72px)]">
        <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[260px] shrink-0 flex-col overflow-y-auto bg-[#0B1F4B] text-white lg:flex">
          <div className="px-5 pb-4 pt-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">{meta.eyebrow}</p>
            <p className="mt-1 font-heading text-lg font-bold text-white">{meta.title}</p>
          </div>

          <nav className="flex-1 space-y-1 px-3 pb-4">{navItems()}</nav>

          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-turquoise text-xs font-bold text-white">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{name}</p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-white/50">{roleLabel(role)}</p>
              </div>
            </div>

            {section === "admin" && (
              <Link
                href="/admin/profil"
                className="mt-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-white/50 transition hover:bg-white/5 hover:text-white"
              >
                <NavIcon name="user" className="h-3.5 w-3.5" />
                Mon profil
              </Link>
            )}
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-6xl">
            {section === "admin" && <Breadcrumb />}
            {children}
            <div className="mt-10 flex flex-col gap-1 border-t border-slate-200/80 pt-4 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <span>© 2026 INNOVA BRIDGE. Tous droits réservés.</span>
              <span className="italic text-slate-400/80">Connecting Ideas to Opportunities</span>
            </div>
          </div>
        </main>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-brand-deep/50 backdrop-blur-[2px]"
            aria-label="Fermer le menu"
          />
          <aside
            id="connected-mobile-nav"
            className="absolute inset-y-0 left-0 flex w-[290px] max-w-[86vw] flex-col bg-[#0B1F4B] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Link
                href={homeHref}
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2.5"
              >
                <Image
                  src="/logo/logo-icon.webp"
                  alt="Icône INNOVA BRIDGE"
                  width={538}
                  height={382}
                  className="h-9 w-9 object-contain"
                />
                <span className="flex flex-col font-heading text-sm font-extrabold leading-[0.95] tracking-tight text-white">
                  <span>INNOVA</span>
                  <span className="text-brand-turquoise">BRIDGE</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
                aria-label="Fermer le menu"
              >
                <NavIcon name="close" className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 pb-2 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">{meta.eyebrow}</p>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">{navItems(true)}</nav>

            <div className="space-y-3 border-t border-white/10 p-4">
              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-turquoise text-xs font-bold text-white">
                  {initial}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-white/50">{roleLabel(role)}</p>
                </div>
              </div>

              <div onClick={() => setDrawerOpen(false)}>
                <LanguageSwitcher tone="dark" />
              </div>

              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                <NavIcon name="external" className="h-4 w-4" />
                Voir le site public
              </Link>

              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                <NavIcon name="logout" className="h-4 w-4" />
                Déconnexion
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
