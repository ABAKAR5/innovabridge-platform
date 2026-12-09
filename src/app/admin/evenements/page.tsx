import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/admin/PageHeader";
import EventAdmin from "@/components/admin/EventAdmin";

export default async function AdminEventsPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") redirect("/admin/login");

  const events = await prisma.event.findMany({ orderBy: { eventDate: "desc" }, include: { _count: { select: { registrations: true } } } });
  return (
    <div>
      <PageHeader title="Événements WEEKLY" subtitle="Créez, publiez et gérez les événements INNOVA BRIDGE WEEKLY." />
      <EventAdmin events={events.map((e) => ({
        id: e.id, title: e.title, eventDate: e.eventDate.toISOString(), endDate: e.endDate?.toISOString() || null,
        location: e.location, capacity: e.capacity, description: e.description || "", invitedProject: e.invitedProject || "",
        experts: e.experts || "", coverImage: e.coverImage || "", isPublished: e.isPublished, registrationsCount: e._count.registrations,
      }))} />
    </div>
  );
}
