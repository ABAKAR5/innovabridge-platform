import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import IntroductionForm from "@/components/forms/IntroductionForm";
import { NavIcon } from "@/components/connected/NavIcon";
import { STAGE_LABELS, formatDate, poleLabel } from "@/lib/project-display";

const INTRO_STATUS: Record<string, { label: string; className: string; hint: string }> = {
  REQUESTED: {
    label: "Demande envoyée",
    className: "bg-brand-yellow/15 text-[#8a6400] ring-brand-yellow/30",
    hint: "L'équipe INNOVA BRIDGE vérifie votre demande avant de la transmettre au porteur.",
  },
  APPROVED_BY_ADMIN: {
    label: "Validée par l'équipe",
    className: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
    hint: "La demande a été transmise au porteur, qui doit maintenant l'accepter.",
  },
  ACCEPTED_BY_FOUNDER: {
    label: "Mise en relation acceptée",
    className: "bg-brand-turquoise/10 text-brand-turquoise ring-brand-turquoise/20",
    hint: "Le porteur a accepté : l'équipe vous mettra en contact directement.",
  },
  REJECTED: {
    label: "Demande refusée",
    className: "bg-red-50 text-red-600 ring-red-100",
    hint: "Cette demande n'a pas abouti. Vous pouvez en soumettre une nouvelle si le projet évolue.",
  },
};

export default async function PartnerProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;

  if (!user?.id) redirect("/connexion");
  if (user.role === "ADMIN") redirect("/admin");
  if (user.role === "FOUNDER") redirect("/dashboard");
  if (user.role !== "PARTNER") redirect("/connexion");

  const org = await prisma.organization.findFirst({ where: { userId: user.id } });
  if (!org || !org.isValidated) redirect("/partenaire");

  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { fields: true, consents: true },
  });

  if (!project) notFound();

  const hasPublicationConsent = project.consents.some(
    (consent) => consent.consentType === "PUBLICATION"
  );
  const visibleFields = project.fields.filter(
    (field) => field.visibility === "PUBLIC" || field.visibility === "PARTNERS_ONLY"
  );

  if (!hasPublicationConsent || visibleFields.length === 0) notFound();

  const existing = await prisma.introduction.findFirst({
    where: { projectId: project.id, organizationId: org.id },
    orderBy: { createdAt: "desc" },
  });
  const existingStatus = existing ? INTRO_STATUS[existing.status] : null;
  const canRequest = !existing || existing.status === "REJECTED";

  const pole = poleLabel(project.assignedPole);
  const stage = STAGE_LABELS[project.stage] ?? project.stage;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/partenaire"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-turquoise transition hover:text-brand-deep"
      >
        <span aria-hidden>←</span> Retour à l&apos;espace partenaire
      </Link>

      <header className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-turquoise">
          Projet partagé avec les partenaires
        </p>
        <h1 className="mt-1 font-heading text-2xl font-bold text-brand-deep">
          {project.title}
        </h1>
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
        <p className="mt-2 text-[11px] text-slate-400">
          Projet reçu le {formatDate(project.createdAt)}
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-heading text-sm font-bold text-brand-deep">
          Informations partagées
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {visibleFields.map((field) => (
            <div key={field.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                {field.fieldName}
              </p>
              <p className="mt-1 text-sm leading-snug text-slate-700">{field.fieldValue}</p>
            </div>
          ))}
        </div>
      </section>

      {existingStatus && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-deep/5 text-brand-deep">
                <NavIcon name="handshake" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-brand-deep">Votre demande</p>
                <p className="text-[11px] text-slate-400">
                  Envoyée le {existing ? formatDate(existing.createdAt) : ""}
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${existingStatus.className}`}
            >
              {existingStatus.label}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{existingStatus.hint}</p>
          {existing?.status === "REJECTED" && existing.rejectionReason && (
            <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              Motif du refus : {existing.rejectionReason}
            </p>
          )}
        </div>
      )}

      {canRequest ? (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-heading text-sm font-bold text-brand-deep">
            Demander une mise en relation
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Expliquez au porteur et à l&apos;équipe l&apos;intérêt de cette mise en relation.
          </p>
          <div className="mt-3 rounded-xl border border-brand-turquoise/20 bg-brand-turquoise/5 p-3 text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-brand-deep">Confidentialité.</span>{" "}
            Les coordonnées du porteur ne sont partagées qu&apos;après validation par
            l&apos;équipe et acceptation explicite du porteur.
          </div>
          <div className="mt-4">
            <IntroductionForm projectId={project.id} />
          </div>
        </section>
      ) : (
        <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs text-slate-500">
          <NavIcon name="clock" className="h-4 w-4 shrink-0" />
          Une demande est déjà en cours pour ce projet. Vous serez notifié de son avancement.
        </div>
      )}
    </div>
  );
}
