import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import AttendanceList from "@/components/admin/AttendanceList";

export default async function AdminEventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");
  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id }, include: { registrations: { orderBy: { createdAt: "asc" } } } });
  if (!event) redirect("/admin/evenements");

  return (
    <div>
      <PageHeader
        title={event.title}
        subtitle={`${event.eventDate.toLocaleString("fr-FR")} — ${event.location} — ${event.registrations.length}/${event.capacity} inscrits`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            {event.isPublished && (
              <a href={`/weekly#edition-${event.id}`} target="_blank" rel="noreferrer" className="rounded-full border border-brand-deep/15 px-4 py-2 text-sm font-semibold text-brand-deep hover:bg-brand-gray">
                Voir sur le site
              </a>
            )}
            <a href={`/api/admin/weekly/${event.id}/export`} className="rounded-full bg-brand-turquoise px-4 py-2 text-sm font-bold text-white">Exporter l&apos;émargement CSV</a>
          </div>
        }
      />
      <AttendanceList registrations={event.registrations.map((r) => ({ id: r.id, fullName: r.fullName, phone: r.phone, email: r.email, profileType: r.profileType, attended: r.attended, createdAt: r.createdAt.toISOString() }))} />
    </div>
  );
}
