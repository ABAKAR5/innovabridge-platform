import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NavIcon } from "@/components/connected/NavIcon";
import { STAGE_LABELS, formatDate } from "@/lib/project-display";

const INTRO_STATUS: Record<string, { label: string; className: string }> = {
  REQUESTED: {
    label: "En attente de validation",
    className: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
  },
  APPROVED_BY_ADMIN: {
    label: "Validée, en attente du porteur",
    className: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  },
  ACCEPTED_BY_FOUNDER: {
    label: "Mise en relation acceptée",
    className: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
  },
  REJECTED: {
    label: "Refusée",
    className: "bg-red-50 text-red-600 ring-red-100",
  },
};

const ORG_TYPE_LABELS: Record<string, string> = {
  COMPANY: "Entreprise",
  BANK: "Banque",
  MUNICIPALITY: "Municipalité",
  UNIVERSITY: "Université",
  NGO: "ONG",
  OTHER: "Partenaire",
};

export default async function PartnerPage() {
  const session = await auth();
  const user = session?.user as
    | { id?: string; role?: string; name?: string | null }
    | undefined;

  if (!user?.id) redirect("/connexion");
  if (user.role === "ADMIN") redirect("/admin");
  if (user.role === "FOUNDER") redirect("/dashboard");
  if (user.role !== "PARTNER") redirect("/connexion");

  const org = await prisma.organization.findFirst({ where: { userId: user.id } });

  if (!org) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-deep/5 text-brand-deep">
            <NavIcon name="handshake" className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-heading text-xl font-bold text-brand-deep">
            Organisation non trouvée
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Votre compte partenaire n&apos;est pas encore rattaché à une organisation.
            Contactez l&apos;équipe INNOVA BRIDGE pour finaliser votre inscription.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep shadow-sm transition hover:brightness-95"
          >
            Contacter l&apos;équipe
            <NavIcon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!org.isValidated) {
    return (
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
            Espace partenaire
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
            {org.name}
          </h1>
        </header>

        <div className="rounded-2xl border border-brand-yellow/40 bg-brand-yellow/5 p-6 shadow-sm sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#8a6400] shadow-sm">
            <NavIcon name="clock" className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-heading text-lg font-bold text-brand-deep">
            Votre organisation est en attente de validation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            L&apos;équipe INNOVA BRIDGE vérifie les informations de votre organisation
            avant d&apos;ouvrir l&apos;accès aux projets et aux demandes de mise en relation.
            Vous serez notifié dès que votre compte sera validé.
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/70 px-4 py-3 text-xs text-slate-500">
            <NavIcon name="user" className="h-4 w-4 shrink-0 text-brand-deep/50" />
            <span>
              Type de partenaire :{" "}
              <strong className="text-brand-deep">
                {ORG_TYPE_LABELS[org.type] ?? org.type}
              </strong>
            </span>
          </div>
        </div>
      </div>
    );
  }

  const [introductions, projects] = await Promise.all([
    prisma.introduction.findMany({
      where: { organizationId: org.id },
      include: { project: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.project.findMany({
      where: { consents: { some: { consentType: "PUBLICATION" } } },
      include: { fields: true, owner: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const visibleProjects = projects.filter((project) =>
    project.fields.some((field) => field.visibility === "PUBLIC" || field.visibility === "PARTNERS_ONLY")
  );

  const firstName = user.name?.trim().split(/\s+/)[0] ?? "";
  const accepted = introductions.filter((intro) => intro.status === "ACCEPTED_BY_FOUNDER").length;
  const pending = introductions.filter(
    (intro) => intro.status === "REQUESTED" || intro.status === "APPROVED_BY_ADMIN"
  ).length;

  const stats = [
    {
      label: "Projets accessibles",
      value: visibleProjects.length,
      icon: "catalog",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
    },
    {
      label: "Demandes en cours",
      value: pending,
      icon: "clock",
      tone: "bg-brand-yellow/15 text-[#8a6400]",
    },
    {
      label: "Mises en relation acceptées",
      value: accepted,
      icon: "handshake",
      tone: "bg-brand-deep/5 text-brand-deep",
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
            Espace partenaire
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
            Bonjour{firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span className="font-semibold text-brand-deep">{org.name}</span>
            <span className="text-slate-300" aria-hidden>
              ·
            </span>
            <span>{ORG_TYPE_LABELS[org.type] ?? org.type}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-turquoise/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-turquoise ring-1 ring-brand-turquoise/20">
              <NavIcon name="check" className="h-3 w-3" />
              Validé
            </span>
          </p>
        </div>

        <Link
          href="/partenaire/projets"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand-deep shadow-sm transition hover:border-brand-turquoise/40 hover:text-brand-turquoise"
        >
          Explorer le catalogue
          <NavIcon name="arrow-right" className="h-4 w-4" />
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.tone}`}
            >
              <NavIcon name={stat.icon} className="h-5 w-5" />
            </span>
            <div>
              <p className="font-heading text-2xl font-bold text-brand-deep">{stat.value}</p>
              <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="font-heading text-lg font-bold text-brand-deep">
            Mes demandes de mise en relation
          </h2>
          <p className="text-xs text-slate-500">
            Le porteur doit accepter avant tout partage de coordonnées.
          </p>
        </div>

        {introductions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-turquoise/10 text-brand-turquoise">
              <NavIcon name="handshake" className="h-5 w-5" />
            </span>
            <p className="mt-3 font-heading text-sm font-bold text-brand-deep">
              Aucune demande pour le moment
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Parcourez les projets accessibles ci-dessous pour demander une mise en relation.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {introductions.map((intro) => {
              const status = INTRO_STATUS[intro.status] ?? INTRO_STATUS.REQUESTED;
              return (
                <div
                  key={intro.id}
                  className="flex flex-wrap items-start justify-between gap-3 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-brand-deep">
                      {intro.project.title}
                    </p>
                    {intro.reason && (
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        Motif : {intro.reason}
                      </p>
                    )}
                    {intro.status === "REJECTED" && intro.rejectionReason && (
                      <p className="mt-1 text-xs text-red-600">
                        Motif du refus : {intro.rejectionReason}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] text-slate-400">
                      Envoyée le {formatDate(intro.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${status.className}`}
                  >
                    {status.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-brand-deep">
              Projets à découvrir
            </h2>
            <p className="text-xs text-slate-500">
              Seuls les champs partagés par le porteur sont visibles.
            </p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
            {visibleProjects.length} projet{visibleProjects.length > 1 ? "s" : ""}
          </span>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-500">
              Aucun projet n&apos;est actuellement partagé avec les partenaires.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project) => {
              const visibleFields = project.fields.filter(
                (field) => field.visibility === "PUBLIC" || field.visibility === "PARTNERS_ONLY"
              );
              const stage = STAGE_LABELS[project.stage] ?? project.stage;

              return (
                <article
                  key={project.id}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-brand-turquoise/30 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-base font-bold leading-snug text-brand-deep">
                      {project.title}
                    </h3>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-turquoise" aria-hidden />
                      {project.domain}
                    </span>
                    <span className="text-slate-300" aria-hidden>
                      ·
                    </span>
                    <span>{stage}</span>
                  </p>

                  <div className="mt-3 space-y-1.5">
                    {visibleFields.slice(0, 3).map((field) => (
                      <p key={field.id} className="text-xs leading-snug text-slate-600">
                        <span className="font-semibold text-brand-deep">{field.fieldName} :</span>{" "}
                        {field.fieldValue}
                      </p>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span className="text-[11px] text-slate-400">
                      {formatDate(project.createdAt)}
                    </span>
                    <Link
                      href={`/partenaire/projets/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-turquoise"
                    >
                      Demander une relation
                      <NavIcon name="arrow-right" className="h-3 w-3" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
