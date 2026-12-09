import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PublicIcon from "@/components/public/PublicIcon";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Catalogue des projets — INNOVA BRIDGE",
  description:
    "Découvrez les projets publiés par INNOVA BRIDGE avec le consentement explicite de leurs porteurs. Coordonnées et informations privées restent protégées.",
};

const domains = ["Numérique", "Agriculture", "Santé", "Éducation", "Énergie", "Commerce"];

const stageLabels: Record<string, string> = {
  IDEA: "Idée",
  PROTOTYPE: "Prototype",
  IN_PROGRESS: "Activité en cours",
};

const fieldLabels: Record<string, string> = {
  title: "Titre",
  problem: "Problème",
  solution: "Solution",
  description: "Description",
  summary: "Résumé",
  impact: "Impact",
  market: "Marché",
  model: "Modèle économique",
  needs: "Besoins",
  location: "Localisation",
};

function fieldLabel(name: string) {
  const normalized = name.replace(/_/g, " ").trim();
  const known = fieldLabels[normalized.toLowerCase()];
  return known ?? normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; stage?: string; q?: string }>;
}) {
  const params = await searchParams;
  const domain = params.domain || "";
  const stage = params.stage || "";
  const q = params.q?.trim() || "";
  const hasFilters = Boolean(domain || stage || q);

  // A project appears only after explicit admin publication AND an active
  // publication consent from the founder.
  const projects = await prisma.project.findMany({
    where: {
      isPublished: true,
      ...(domain ? { domain } : {}),
      ...(stage ? { stage: stage as never } : {}),
      consents: { some: { consentType: "PUBLICATION" } },
    },
    include: { fields: true },
    orderBy: { createdAt: "desc" },
  });

  // Only fields explicitly marked PUBLIC are exposed; no owner coordinates.
  const visible = projects
    .map((project) => {
      const publicFields = project.fields.filter((field) => field.visibility === "PUBLIC");
      const publicTitle = publicFields.find((field) => field.fieldName.toLowerCase() === "title");
      return { ...project, publicFields, publicTitle: publicTitle?.fieldValue || project.title || "Projet" };
    })
    .filter((project) => {
      if (!q) return true;
      const needle = q.toLowerCase();
      return (
        project.publicTitle.toLowerCase().includes(needle) ||
        project.publicFields.some((field) => field.fieldValue.toLowerCase().includes(needle))
      );
    });

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-brand-deep/5 bg-brand-gray">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:py-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">Catalogue</p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-deep sm:text-5xl">
              Des projets réels, publiés avec accord.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-deep/60">
              Chaque fiche est publiée par l'équipe INNOVA BRIDGE avec le consentement explicite du porteur.
              Les coordonnées et les informations privées ne sont jamais affichées.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-self-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-deep shadow-sm">
              <PublicIcon name="layers" className="h-4 w-4 text-brand-turquoise" />
              {visible.length} projet{visible.length > 1 ? "s" : ""} affiché{visible.length > 1 ? "s" : ""}
            </span>
            <Link href="/soumettre-projet" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline">
              Soumettre le mien
              <PublicIcon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 pt-8">
        <form method="get" className="rounded-2xl border border-brand-deep/5 bg-white p-3 shadow-sm">
          <div className="grid gap-2 md:grid-cols-[1.4fr_0.9fr_0.9fr_auto]">
            <label className="relative">
              <span className="sr-only">Rechercher un projet</span>
              <PublicIcon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-deep/35" />
              <input
                name="q"
                defaultValue={q}
                placeholder="Rechercher par titre, problème, solution…"
                className="h-11 w-full rounded-xl border border-brand-deep/10 bg-white pl-9 pr-3 text-sm text-brand-deep outline-none transition placeholder:text-brand-deep/35 focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15"
              />
            </label>

            <label>
              <span className="sr-only">Domaine</span>
              <select
                name="domain"
                defaultValue={domain}
                className="h-11 w-full rounded-xl border border-brand-deep/10 bg-white px-3 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15"
              >
                <option value="">Tous les domaines</option>
                {domains.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="sr-only">Stade</span>
              <select
                name="stage"
                defaultValue={stage}
                className="h-11 w-full rounded-xl border border-brand-deep/10 bg-white px-3 text-sm text-brand-deep outline-none transition focus:border-brand-turquoise focus:ring-2 focus:ring-brand-turquoise/15"
              >
                <option value="">Tous les stades</option>
                <option value="IDEA">Idée</option>
                <option value="PROTOTYPE">Prototype</option>
                <option value="IN_PROGRESS">Activité en cours</option>
              </select>
            </label>

            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-deep px-5 text-sm font-bold text-white transition hover:bg-brand-turquoise md:flex-none"
              >
                Filtrer
                <PublicIcon name="arrow" className="h-4 w-4" />
              </button>
              {hasFilters && (
                <a
                  href="?"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-brand-deep/10 px-3 text-sm font-semibold text-brand-deep/60 transition hover:border-brand-deep/25 hover:text-brand-deep"
                >
                  Effacer
                </a>
              )}
            </div>
          </div>
        </form>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 lg:py-10">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-brand-deep/15 bg-brand-gray px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-turquoise shadow-sm">
              <PublicIcon name="search" className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-deep">
              {hasFilters ? "Aucun projet ne correspond à ces filtres." : "Le catalogue se prépare."}
            </h2>
            <p className="mt-2 max-w-md text-sm text-brand-deep/55">
              {hasFilters
                ? "Essayez un autre domaine, un autre stade ou un mot-clé plus large."
                : "Seuls les projets publiés avec l'accord de leur porteur apparaissent ici. Le premier projet publié prendra place sur cette page."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasFilters && (
                <a href="?" className="inline-flex items-center gap-2 rounded-full border border-brand-deep/15 bg-white px-5 py-2.5 text-sm font-semibold text-brand-deep hover:border-brand-turquoise hover:text-brand-turquoise">
                  Réinitialiser les filtres
                </a>
              )}
              <Link href="/soumettre-projet" className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-turquoise">
                Soumettre un projet
                <PublicIcon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => {
              const fields = project.publicFields
                .filter((field) => field.fieldName.toLowerCase() !== "title")
                .slice(0, 3);

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-deep/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-deep/5"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-brand-turquoise to-brand-yellow" aria-hidden />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand-gray px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-deep/60">
                        {project.domain}
                      </span>
                      <span className="rounded-full bg-brand-turquoise/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-turquoise">
                        {stageLabels[project.stage] ?? project.stage}
                      </span>
                    </div>

                    <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-brand-deep">
                      {project.publicTitle}
                    </h2>

                    {fields.length > 0 ? (
                      <dl className="mt-4 space-y-3">
                        {fields.map((field) => (
                          <div key={field.id}>
                            <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-deep/35">
                              {fieldLabel(field.fieldName)}
                            </dt>
                            <dd className="mt-0.5 line-clamp-3 text-sm leading-relaxed text-brand-deep/60">
                              {field.fieldValue}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p className="mt-4 text-sm text-brand-deep/50">
                        Le porteur a choisi de ne partager que l'essentiel de ce projet.
                      </p>
                    )}

                    <div className="mt-auto border-t border-brand-deep/5 pt-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-turquoise hover:underline"
                      >
                        Exprimer mon intérêt
                        <PublicIcon name="arrowUpRight" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-brand-gray p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <PublicIcon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-brand-turquoise" />
            <p className="max-w-2xl text-sm text-brand-deep/60">
              Une fiche ne vaut pas mise en relation automatique. Pour rencontrer un porteur, passez par
              INNOVA BRIDGE : nous vérifions l'intérêt et le consentement des deux côtés.
            </p>
          </div>
          <Link href="/contact" className="shrink-0 text-sm font-bold text-brand-turquoise hover:underline">
            Nous écrire
          </Link>
        </div>
      </section>
    </div>
  );
}
