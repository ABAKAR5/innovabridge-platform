import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { homeForRole } from "@/lib/roles";

const IN_PROGRESS_STATUSES = [
  "EVALUATION",
  "ORIENTED",
  "ACCOMPANIED",
  "INTRODUCED",
  "PRESENTED",
  "FOLLOWUP",
];

export default async function AdminOverviewPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!session) redirect("/admin/login");
  if (role !== "ADMIN") redirect(homeForRole(role));

  const now = new Date();

  const [
    projectsReceived,
    projectsInProgress,
    pendingPartners,
    activePartners,
    unreadMessages,
    nextEvent,
    recentApplications,
    pendingIntroductions,
    kpi,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({
      where: { status: { in: IN_PROGRESS_STATUSES as never[] } },
    }),
    prisma.organization.count({ where: { isValidated: false } }),
    prisma.organization.count({ where: { isValidated: true } }),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.event.findFirst({
      where: { eventDate: { gte: now } },
      orderBy: { eventDate: "asc" },
      include: { _count: { select: { registrations: true } } },
    }),
    prisma.project.findMany({
      include: { owner: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.introduction.findMany({
      where: { status: "REQUESTED" },
      include: { project: true, organization: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.kpiManual.findFirst(),
  ]);

  return (
    <div>
      <PageHeader
        title="Vue d'ensemble"
        subtitle="Pilotez l'activité d'INNOVA BRIDGE en un coup d'œil."
        action={
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-turquoise/20 bg-brand-turquoise/5 px-3 py-1.5 text-xs font-semibold text-brand-turquoise">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-turquoise" aria-hidden />
            Données en direct
          </span>
        }
      />

      <AdminDashboard
        kpis={{
          projectsReceived,
          projectsInProgress,
          pendingPartners,
          activePartners,
          unreadMessages,
        }}
        nextEvent={
          nextEvent
            ? {
                title: nextEvent.title,
                eventDate: nextEvent.eventDate.toISOString(),
                registrations: nextEvent._count.registrations,
              }
            : null
        }
        recentApplications={recentApplications.map((project) => ({
          id: project.id,
          title: project.title,
          owner: project.owner.fullName,
          domain: project.domain,
          status: project.status,
          createdAt: project.createdAt.toISOString(),
        }))}
        pendingIntroductions={pendingIntroductions.map((intro) => ({
          id: intro.id,
          projectTitle: intro.project.title,
          orgName: intro.organization.name,
          reason: intro.reason,
          createdAt: intro.createdAt.toISOString(),
        }))}
        kpi={
          kpi
            ? {
                id: kpi.id,
                partnerships: kpi.partnerships,
                fundedProjects: kpi.fundedProjects,
                jobsCreated: kpi.jobsCreated,
                proofNote: kpi.proofNote,
              }
            : null
        }
      />
    </div>
  );
}
