"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    { href: "/", label: t("home") },
    { href: "/a-propos", label: t("about") },
    { href: "/poles", label: t("poles") },
    { href: "/parcours", label: t("parcours") },
    { href: "/projets", label: t("projects") },
    { href: "/opportunites", label: t("opportunities") },
    { href: "/weekly", label: t("weekly") },
    { href: "/contact", label: t("contact") },
    { href: "/connexion", label: t("login") },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-gray">
      <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center justify-start">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="INNOVA BRIDGE accueil">
            <Image
              src="/logo/logo-icon.webp"
              alt="Icône INNOVA BRIDGE — pont et Afrique"
              width={538}
              height={382}
              priority
              className="w-11 h-11 object-contain shrink-0"
            />
            <span className="flex flex-col font-heading font-extrabold text-base leading-[0.95] tracking-tight text-[#0B1F4B]">
              <span>INNOVA</span>
              <span className="text-[#0E9F8E]">BRIDGE</span>
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-4 text-sm font-medium whitespace-nowrap">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-brand-deep hover:text-brand-turquoise transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-3 lg:gap-2 xl:gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="hidden sm:inline text-sm font-semibold text-brand-deep/70 hover:text-brand-deep"
            >
              Déconnexion
            </button>
          ) : (
            <Link
              href="/connexion"
              className="hidden sm:inline text-sm font-semibold text-brand-turquoise hover:underline"
            >
              Connexion
            </Link>
          )}
          <Link
            href="/soumettre-projet"
            className="border-2 border-brand-deep text-brand-deep font-bold text-sm lg:text-[13px] xl:text-sm px-3 lg:px-2 xl:px-4 py-1.5 rounded-full hover:bg-brand-deep hover:text-white transition-colors whitespace-nowrap"
          >
            <span className="sm:hidden lg:inline xl:hidden">{t("submit").split(" ")[0]}</span>
            <span className="hidden sm:inline lg:hidden xl:inline">{t("submit")}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-gray text-brand-deep"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden absolute inset-x-0 top-full max-h-[calc(100vh-72px)] overflow-y-auto border-t border-brand-gray bg-white shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm font-medium">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-brand-deep hover:text-brand-turquoise"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
