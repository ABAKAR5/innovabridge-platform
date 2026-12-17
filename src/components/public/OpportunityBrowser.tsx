"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PublicIcon from "@/components/public/PublicIcon";
import {
  OPPORTUNITY_TYPE_LABELS,
  OPPORTUNITY_TYPE_STYLES,
  type OpportunityItem,
} from "@/lib/opportunities";

const statusStyles: Record<OpportunityItem["statusTone"], string> = {
  open: "bg-brand-turquoise/10 text-brand-turquoise",
  soon: "bg-amber-50 text-[#8a6400]",
  closed: "bg-slate-100 text-slate-500",
};

const statusDots: Record<OpportunityItem["statusTone"], string> = {
  open: "bg-brand-turquoise",
  soon: "bg-[#c89400]",
  closed: "bg-slate-400",
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function OpportunityBrowser({ items }: { items: OpportunityItem[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("ALL");

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.type, (counts.get(item.type) ?? 0) + 1);
    return counts;
  }, [items]);

  const results = useMemo(() => {
    const needle = normalize(query);
    return items.filter((item) => {
      if (type !== "ALL" && item.type !== type) return false;
      if (!needle) return true;
      return normalize(`${item.title} ${item.description} ${item.typeLabel}`).includes(needle);
    });
  }, [items, query, type]);

  const hasFilters = query.length > 0 || type !== "ALL";

  function reset() {
    setQuery("");
    setType("ALL");
  }

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-brand-deep/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
            Le fil des opportunités
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
            Les annonces publiées
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-brand-deep/55">
            Filtrez par type ou recherchez un mot-clé : concours, financement, formation, appel à projets.
          </p>
        </div>

        <div className="relative w-full lg:max-w-xs">
          <span
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <PublicIcon name="search" className="h-4 w-4" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une opportunité"
            aria-label="Rechercher une opportunité"
            className="w-full rounded-full border border-brand-deep/15 bg-white py-2.5 pl-9 pr-4 text-sm text-brand-deep outline-none transition placeholder:text-slate-400 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/20"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setType("ALL")}
          aria-pressed={type === "ALL"}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
            type === "ALL"
              ? "bg-brand-deep text-white"
              : "border border-brand-deep/15 bg-white text-brand-deep/70 hover:border-brand-turquoise hover:text-brand-turquoise"
          }`}
        >
          Toutes <span className="ml-1 opacity-60">{items.length}</span>
        </button>
        {Array.from(typeCounts.entries()).map(([value, count]) => {
          const selected = type === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setType(value)}
              aria-pressed={selected}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selected
                  ? "bg-brand-deep text-white"
                  : "border border-brand-deep/15 bg-white text-brand-deep/70 hover:border-brand-turquoise hover:text-brand-turquoise"
              }`}
            >
              {OPPORTUNITY_TYPE_LABELS[value] ?? "Opportunité"}{" "}
              <span className="ml-1 opacity-60">{count}</span>
            </button>
          );
        })}
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-brand-deep/50 transition hover:text-brand-turquoise"
          >
            Réinitialiser
          </button>
        )}
      </div>

      <p aria-live="polite" className="mt-5 text-xs font-semibold uppercase tracking-wide text-brand-deep/40">
        {results.length} annonce{results.length > 1 ? "s" : ""}
        {hasFilters ? " correspondante" + (results.length > 1 ? "s" : "") : " en cours"}
      </p>

      {/* Results */}
      {results.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-brand-deep/15 bg-brand-gray px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-turquoise shadow-sm">
            <PublicIcon name="search" className="h-5 w-5" />
          </span>
          <h3 className="mt-4 font-heading text-lg font-bold text-brand-deep">
            Aucune annonce ne correspond à votre recherche.
          </h3>
          <p className="mt-2 max-w-md text-sm text-brand-deep/55">
            Essayez un autre mot-clé, ou affichez à nouveau toutes les opportunités publiées.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-deep/15 bg-white px-5 py-2.5 text-sm font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
          >
            Tout afficher
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {results.map((item) => {
            const closed = item.statusTone === "closed";
            return (
              <article
                key={item.id}
                className="group flex h-full flex-col rounded-2xl border border-brand-deep/10 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand-turquoise/40 hover:shadow-[0_20px_45px_-28px_rgba(11,42,69,0.45)]"
              >
                <div className="flex items-center gap-3">
                  {item.deadlineDay && item.deadlineMonth ? (
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-gray">
                      <span className="font-heading text-base font-extrabold leading-none text-brand-deep">
                        {item.deadlineDay}
                      </span>
                      <span className="mt-0.5 text-[8px] font-bold tracking-wider text-brand-turquoise">
                        {item.deadlineMonth}
                      </span>
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-turquoise/10 text-brand-turquoise">
                      <PublicIcon name="calendar" className="h-5 w-5" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        OPPORTUNITY_TYPE_STYLES[item.type] ?? OPPORTUNITY_TYPE_STYLES.OTHER
                      }`}
                    >
                      {item.typeLabel}
                    </span>
                    <p
                      className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyles[item.statusTone]}`}
                    >
                      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${statusDots[item.statusTone]}`} />
                      {item.statusLabel}
                    </p>
                  </div>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-brand-deep">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-brand-deep/60">
                  {item.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                  <p className="text-xs text-brand-deep/45">
                    {item.deadlineLabel ?? "Candidature permanente"}
                  </p>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                        closed
                          ? "border border-brand-deep/15 text-brand-deep/60 hover:border-brand-turquoise hover:text-brand-turquoise"
                          : "bg-brand-deep text-white hover:bg-brand-turquoise"
                      }`}
                    >
                      {closed ? "Voir l'annonce" : "Postuler"}
                      <PublicIcon name="arrowUpRight" className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href="https://wa.me/23560449070"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-brand-deep/15 px-4 py-2 text-xs font-semibold text-brand-deep transition hover:border-brand-turquoise hover:text-brand-turquoise"
                    >
                      <PublicIcon name="chat" className="h-3.5 w-3.5" />
                      Nous contacter
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-2 border-t border-brand-deep/10 pt-4 text-xs text-brand-deep/40 sm:flex-row sm:items-center sm:justify-between">
        <p>
          INNOVA BRIDGE relaie ces opportunités à titre informatif. Les conditions font foi chez
          l&apos;organisateur.
        </p>
        <Link href="/proposer-une-opportunite" className="font-semibold text-brand-turquoise hover:underline">
          Signaler une erreur ou une annonce
        </Link>
      </div>
    </div>
  );
}
