import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import ProjectAdminForm from "@/components/forms/ProjectAdminForm";
import AttachmentList from "@/components/projects/AttachmentList";

const visibilityLabel: Record<string, string> = {
  PRIVATE: "Privé (équipe uniquement)",
  PARTNERS_ONLY: "Partenaires validés",
  PUBLIC: "Public",
};

export default async function AdminProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      owner: true,
      fields: true,
      consents: true,
      assignedStaff: true,
      attachments: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!project) notFound();

  const staff = await prisma.user.findMany({ where: { role: { in: ["ADMIN", "FOUNDER", "PARTNER"] } }, select: { id: true, fullName: true, role: true } });

  return (
    <div className="space-y-6">
      <PageHeader title={project.title} subtitle={`Porteur : ${project.owner.fullName} (${project.owner.email})`} />

      <ProjectAdminForm
        project={{
          id: project.id,
          status: project.status,
          assignedPole: project.assignedPole,
          assignedStaffId: project.assignedStaffId,
          internalNotes: project.internalNotes,
          hasPublicationConsent: project.consents.some((c) => c.consentType === "PUBLICATION"),
          isPublished: project.isPublished,
        }}
        staff={staff}
      />

      <section className="rounded-xl border border-brand-gray bg-white p-5">
        <h2 className="font-heading font-bold text-brand-deep">Champs du projet & confidentialité</h2>
        <div className="mt-3 space-y-2">
          {project.fields.map((f) => (
            <div key={f.id} className="rounded-lg bg-brand-gray p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-brand-deep">{f.fieldName}</p>
                <span className="rounded-full bg-brand-deep px-2 py-0.5 text-[11px] font-semibold text-white">{visibilityLabel[f.visibility] || f.visibility}</span>
              </div>
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{f.fieldValue}</p>
            </div>
          ))}
          {project.fields.length === 0 && <p className="text-sm text-slate-500">Aucun champ soumis.</p>}
        </div>
        <p className="mt-3 text-xs text-slate-500">Consentements : {project.consents.length ? project.consents.map((c) => c.consentType).join(", ") : "aucun"}</p>
      </section>

      <section className="rounded-xl border border-brand-gray bg-white p-5">
        <h2 className="font-heading font-bold text-brand-deep">Pièces jointes</h2>
        <p className="mt-1 text-sm text-slate-500">
          Les fichiers téléversés sont stockés hors racine publique et téléchargés via une route
          sécurisée. Seuls l&apos;administrateur et le porteur du projet peuvent les ouvrir.
        </p>
        <AttachmentList projectId={project.id} attachments={project.attachments} />
      </section>
    </div>
  );
}
