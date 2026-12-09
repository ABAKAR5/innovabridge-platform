import Link from "next/link";
import { NavIcon } from "@/components/connected/NavIcon";
import IntroductionDecision from "@/components/forms/IntroductionDecision";
import ProjectStatusProgress from "@/components/dashboard/ProjectStatusProgress";
import VisibilityBadge from "@/components/dashboard/VisibilityBadge";
import {
  STAGE_LABELS,
  formatDate,
  poleLabel,
  projectStatusLabel,
  projectVisibility,
} from "@/lib/project-display";

type ProjectCardProject = {
  id: string;
  title: string;
  domain: string;
  stage: string;
  assignedPole: string | null;
  status: string;
  isPublished: boolean;
  createdAt: Date;
  fields: { visibility: string }[];
  consents: { consentType: string }[];
};

type IntroductionRequest = {
  id: string;
  organizationName: string;
  reason: string | null;
};

export default function ProjectCard({
  project,
  introductions,
}: {
  project: ProjectCardProject;
  introductions: IntroductionRequest[];
}) {
  const visibility = projectVisibility(project);
  const pole = poleLabel(project.assignedPole);
  const stage = STAGE_LABELS[project.stage] ?? project.stage;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-heading text-lg font-bold text-brand-deep">{project.title}</h2>
              <VisibilityBadge visibility={visibility} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-turquoise" aria-hidden />
                {project.domain}
              </span>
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

          <span className="inline-flex items-center rounded-full bg-brand-deep px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            {projectStatusLabel(project.status)}
          </span>
        </div>

        <div className="mt-5">
          <ProjectStatusProgress status={project.status} />
        </div>
      </div>

      {introductions.length > 0 && (
        <div className="border-t border-brand-yellow/40 bg-brand-yellow/10 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand-yellow shadow-sm">
              <NavIcon name="handshake" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm font-bold text-brand-deep">
                {introductions.length > 1
                  ? "Demandes de mise en relation"
                  : "Demande de mise en relation"}
              </p>
              <p className="mt-0.5 text-xs text-brand-deep/60">
                Vos coordonnées ne seront partagées qu&apos;après votre acceptation.
              </p>

              <div className="mt-3 space-y-2">
                {introductions.map((intro) => (
                  <div
                    key={intro.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-yellow/50 bg-white p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-deep">
                        {intro.organizationName}
                      </p>
                      {intro.reason && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          Motif : {intro.reason}
                        </p>
                      )}
                    </div>
                    <IntroductionDecision id={intro.id} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <p className="text-xs text-slate-400">Soumis le {formatDate(project.createdAt)}</p>
        <Link
          href={`/dashboard/projets/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-turquoise transition hover:text-brand-deep"
        >
          Gérer la confidentialité
          <NavIcon name="arrow-right" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
