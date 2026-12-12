import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProjectPrivacyForm from "@/components/forms/ProjectPrivacyForm";
import ProjectStatusProgress from "@/components/dashboard/ProjectStatusProgress";
import VisibilityBadge from "@/components/dashboard/VisibilityBadge";
import AttachmentList from "@/components/projects/AttachmentList";
import { NavIcon } from "@/components/connected/NavIcon";
import {
  STAGE_LABELS,
  poleLabel,
  projectVisibility,
} from "@/lib/project-display";

export default async function FounderProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;

  if (!user?.id) redirect("/connexion");
  if (user.role === "ADMIN") redirect("/admin");
  if (user.role === "PARTNER") redirect("/partenaire");
  if (user.role !== "FOUNDER") redirect("/connexion");

  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      fields: true,
      consents: true,
      attachments: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!project || project.ownerId !== user.id) notFound();

  const visibility = projectVisibility(project);
  const pole = poleLabel(project.assignedPole);
  const stage = STAGE_LABELS[project.stage] ?? project.stage;

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-turquoise transition hover:text-brand-deep"
      >
        <span aria-hidden>←</span> Retour au tableau de bord
      </Link>

      <header className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
              Confidentialité du projet
            </p>
            <h1 className="mt-1 font-heading text-2xl font-bold text-brand-deep">
              {project.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span>{project.domain}</span>
              <span className="text-slate-300" aria-hidden>
                ·
              </span>
              <span>{stage}</span>
              {pole && (
                <>
                  <span className="text-slate-300" aria-hidden>
                    ·
                  </span>
                  <span className="font-semibold text-brand-deep">{pole}</span>
                </>
              )}
            </div>
          </div>
          <VisibilityBadge visibility={visibility} />
        </div>

        <div className="mt-5">
          <ProjectStatusProgress status={project.status} />
        </div>
      </header>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <ProjectPrivacyForm project={project} />
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-lg font-bold text-brand-deep">Mes documents</h2>
        <p className="mt-1 text-sm text-slate-500">
          Les fichiers que vous avez joints à votre projet. Ils restent privés et ne sont visibles
          que par vous et l&apos;équipe INNOVA BRIDGE.
        </p>
        <AttachmentList
          projectId={project.id}
          attachments={project.attachments}
          emptyLabel="Aucun document joint pour ce projet."
        />
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-brand-turquoise/20 bg-brand-turquoise/5 p-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-turquoise shadow-sm">
          <NavIcon name="lock" className="h-4 w-4" />
        </span>
        <p className="text-sm leading-relaxed text-slate-600">
          <span className="font-semibold text-brand-deep">Rappel confidentialité.</span> Les
          coordonnées du porteur ne sont partagées avec un partenaire qu&apos;après validation par
          l&apos;administration et acceptation explicite de votre part.
        </p>
      </div>
    </div>
  );
}
