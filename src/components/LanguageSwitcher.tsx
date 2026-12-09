"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const activeClass = tone === "dark" ? "text-white" : "text-brand-turquoise";
  const idleClass = tone === "dark" ? "text-white/50 hover:text-white" : "text-brand-deep/50 hover:text-brand-deep";
  const separatorClass = tone === "dark" ? "text-white/25" : "text-brand-deep/30";

  function switchLocale(newLocale: string) {
    // Set cookie
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
    // Remove current locale prefix from path if present
    let newPath = pathname;
    if (newPath.startsWith("/en") || newPath.startsWith("/fr")) {
      newPath = newPath.replace(/^\/(en|fr)/, "");
    }
    const prefix = newLocale === "fr" ? "" : `/${newLocale}`;
    router.push(`${prefix}${newPath || "/"}`);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-1 text-sm font-semibold">
      <button
        onClick={() => switchLocale("fr")}
        className={locale === "fr" ? activeClass : idleClass}
      >
        FR
      </button>
      <span className={separatorClass}>|</span>
      <button
        onClick={() => switchLocale("en")}
        className={locale === "en" ? activeClass : idleClass}
      >
        EN
      </button>
    </div>
  );
}
