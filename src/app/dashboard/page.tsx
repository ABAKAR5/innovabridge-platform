import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NavIcon } from "@/components/connected/NavIcon";
import FounderEmptyState from "@/components/dashboard/FounderEmptyState";
import ProjectCard from "@/components/dashboard/ProjectCard";

const IN_PROGRESS_STATUSES = [
  "EVALUATION",
  "ORIENTED",
  "ACCOMPANIED",
  "INTRODUCED",
  "PRESENTED",
  "FOLLOWUP",
];

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user as
    | { id?: string; role?: string; name?: string | null }
    | undefined;

  if (!user?.id) redirect("/connexion");
  if (user.role === "ADMIN") redirect("/admin");
  if (user.role === "PARTNER") redirect("/partenaire");
  if (user.role !== "FOUNDER") redirect("/connexion");

  const [projects, pendingIntroductions] = await Promise.all([
    prisma.project.findMany({
      where: { ownerId: user.id },
      include: { fields: true, consents: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.introduction.findMany({
      where: { status: "APPROVED_BY_ADMIN", project: { ownerId: user.id } },
      include: { organization: true, project: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const introsByProject = new Map<string, typeof pendingIntroductions>();
  for (const intro of pendingIntroductions) {
    const list = introsByProject.get(intro.projectId) ?? [];
    list.push(intro);
    introsByProject.set(intro.projectId, list);
  }

  const firstName = user.name?.trim().split(/\s+/)[0] ?? "";
  const inProgress = projects.filter((project) =>
    IN_PROGRESS_STATUSES.includes(project.status)
  ).length;

  const stats = [
    {
      label: "Projets soumis",
      value: projects.length,
      icon: "projects",
      tone: "bg-brand-turquoise/10 text-brand-turquoise",
    },
    {
      label: "En accompagnement",
      value: inProgress,
      icon: "spark",
      tone: "bg-brand-yellow/15 text-[#8a6400]",
    },
    {
      label: "Demandes à traiter",
      value: pendingIntroductions.length,
      icon: "handshake",
      tone: "bg-brand-deep/5 text-brand-deep",
    },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
            Espace porteur
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-brand-deep sm:text-3xl">
            Bonjour{firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Suivez l&apos;avancement de vos projets et vos demandes de mise en relation.
          </p>
        </div>

        {projects.length > 0 && (
          <Link
            href="/dashboard/soumettre-projet"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-deep shadow-sm transition hover:brightness-95"
          >
            <NavIcon name="plus" className="h-4 w-4" />
            Soumettre un projet
          </Link>
        )}
      </header>

      {projects.length === 0 ? (
        <FounderEmptyState />
      ) : (
        <>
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-lg font-bold text-brand-deep">Mes projets</h2>
                <p className="text-xs text-slate-500">
                  {projects.length} projet{projects.length > 1 ? "s" : ""} suivi
                  {projects.length > 1 ? "s" : ""} par l&apos;équipe
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 ring-1 ring-slate-200">
                Confidentiel par défaut
              </span>
            </div>

            <div className="space-y-4">
              {projects.map((project) => {
                const introductions = introsByProject.get(project.id) ?? [];
                return (
                  <ProjectCard
                    key={project.id}
                    project={{
                      id: project.id,
                      title: project.title,
                      domain: project.domain,
                      stage: project.stage,
                      assignedPole: project.assignedPole,
                      status: project.status,
                      isPublished: project.isPublished,
                      createdAt: project.createdAt,
                      fields: project.fields.map((field) => ({
                        visibility: field.visibility,
                      })),
                      consents: project.consents.map((consent) => ({
                        consentType: consent.consentType,
                      })),
                    }}
                    introductions={introductions.map((intro) => ({
                      id: intro.id,
                      organizationName: intro.organization.name,
                      reason: intro.reason,
                    }))}
                  />
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
