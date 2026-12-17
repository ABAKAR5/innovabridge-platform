"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PublicIcon from "@/components/public/PublicIcon";

type Props = {
  title: string;
  subtitle?: string;
  badge?: string;
  panelKicker?: string;
  panelTitle?: string;
  panelText?: React.ReactNode;
  panelPoints?: string[];
  className?: string;
  showHomeLink?: boolean;
  showBrandMark?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export default function AuthScreen({
  title,
  subtitle,
  badge,
  panelKicker = "Espace membre",
  panelTitle = "Vos projets, vos échanges, vos prochaines étapes.",
  panelText = "Un seul espace pour suivre l'avancement, retrouver les documents partagés et préparer les rencontres.",
  panelPoints,
  className = "min-h-screen",
  showHomeLink = true,
  showBrandMark = true,
  children,
  footer,
}: Props) {
  return (
    <div className={`flex ${className} flex-col bg-white md:flex-row`}>
      {/* Brand panel */}
      <aside className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-brand-deep px-6 py-8 text-white md:w-[46%] md:px-10 md:py-10 lg:px-14">
        <Image
          src="/images/apropos_img.jpeg"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 46vw, 100vw"
          className="object-cover object-center opacity-25"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand-deep via-brand-deep/90 to-brand-deep/70" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(14,159,142,0.35),transparent_45%)]" />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-white/5" />
        <div aria-hidden className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full border-[28px] border-brand-turquoise/10" />

        <div className="relative flex items-center gap-3">
          {showBrandMark && (
            <>
              <Image
                src="/logo/logo-white-lockup.png"
                alt="Logo INNOVA BRIDGE"
                width={538}
                height={382}
                className="h-11 w-auto shrink-0 object-contain"
                priority
              />
              <span className="font-heading font-bold tracking-wide">
                INNOVA <span className="text-brand-turquoise">BRIDGE</span>
              </span>
            </>
          )}
        </div>

        <div className="relative mt-10 max-w-sm md:mt-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-yellow">{panelKicker}</p>
          <h2
            className="mt-3 font-heading text-xl font-bold leading-snug text-white md:text-3xl"
            style={{ color: "white" }}
          >
            {panelTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/60">{panelText}</p>

          {panelPoints && panelPoints.length > 0 && (
            <ul className="mt-4 space-y-2">
              {panelPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-xs text-white/70">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-turquoise/20 text-brand-turquoise">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-2.5 w-2.5"
                    >
                      <path d="m5 12 4.5 4.5L19 7" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-white/75">
            <PublicIcon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-brand-turquoise" />
            <div>
              <p className="font-semibold text-white">Vos données restent les vôtres.</p>
              <p className="mt-1 text-xs leading-relaxed">
                Aucune information n'est partagée sans votre consentement explicite.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-6 hidden items-center justify-between text-xs text-white/40 md:flex">
          <span className="inline-flex items-center gap-1.5">
            <PublicIcon name="pin" className="h-3.5 w-3.5" /> Abéché — Tchad
          </span>
          <Link href="/contact" className="transition hover:text-white">
            Besoin d'aide ?
          </Link>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-1 items-center justify-center px-5 py-10 md:px-10 lg:px-14">
        <div className="w-full max-w-[440px]">
        {showHomeLink && (
          <div className="mb-4 flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-slate-500 transition-colors hover:text-brand-deep"
            >
              <span aria-hidden>←</span> Retour à l&apos;accueil
            </Link>
          </div>
        )}
          {badge && (
            <span className="mb-5 inline-block rounded-full bg-brand-gray px-3 py-1 text-xs font-semibold text-brand-deep">
              {badge}
            </span>
          )}
          <h1 className="font-heading text-2xl font-bold text-brand-deep md:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-slate-600">{subtitle}</p>}
          <div className="mt-7">{children}</div>
          {footer && <div className="mt-6 text-sm text-slate-600">{footer}</div>}
          <div className="mt-8 text-xs text-slate-400">
            <Link href="/legal/mentions" className="hover:text-brand-turquoise">
              Mentions légales
            </Link>
            {" · "}
            <Link href="/legal/confidentialite" className="hover:text-brand-turquoise">
              Confidentialité
            </Link>
            {" · "}
            <Link href="/legal/cgu" className="hover:text-brand-turquoise">
              Conditions d&apos;utilisation
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AuthField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export const authInputClass =
  "w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20";

export function PasswordInput({
  value,
  onChange,
  placeholder = "Mot de passe",
  minLength,
  required = true,
  id,
  autoComplete = "current-password",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minLength?: number;
  required?: boolean;
  id?: string;
  autoComplete?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        minLength={minLength}
        required={required}
        autoComplete={autoComplete}
        className={`${authInputClass} pr-12`}
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-brand-deep"
        aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
      >
        {show ? (
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            <path d="m3 3 18 18" />
          </svg>
        ) : (
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}
