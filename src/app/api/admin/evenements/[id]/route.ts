import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { deleteUploadedFile } from "@/lib/upload";
import { z } from "zod";

const schema = z
  .object({
    title: z.string().min(2).max(200).optional(),
    eventDate: z.string().min(4).optional(),
    endDate: z.string().optional().nullable(),
    location: z.string().min(2).max(200).optional(),
    capacity: z.number().int().min(1).max(100000).optional(),
    description: z.string().max(5000).optional().nullable(),
    invitedProject: z.string().max(200).optional().nullable(),
    experts: z.string().max(1000).optional().nullable(),
    coverImage: z.string().max(500).optional().nullable(),
    isPublished: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Aucune donnée à mettre à jour.",
  });

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }
  const d = parsed.data;

  const previous = await prisma.event.findUnique({
    where: { id },
    select: { coverImage: true },
  });
  if (!previous) {
    return NextResponse.json({ error: "Événement introuvable." }, { status: 404 });
  }

  let eventDate: Date | undefined;
  if (d.eventDate !== undefined) {
    eventDate = new Date(d.eventDate);
    if (Number.isNaN(eventDate.getTime())) {
      return NextResponse.json({ error: "Date de début invalide." }, { status: 400 });
    }
  }

  let endDate: Date | null | undefined;
  if (d.endDate !== undefined) {
    endDate = d.endDate ? new Date(d.endDate) : null;
    if (endDate && Number.isNaN(endDate.getTime())) {
      return NextResponse.json({ error: "Date de fin invalide." }, { status: 400 });
    }
  }

  const coverImage = d.coverImage === undefined ? undefined : d.coverImage || null;

  const updated = await prisma.event.update({
    where: { id },
    data: {
      ...(d.title !== undefined ? { title: d.title } : {}),
      ...(eventDate !== undefined ? { eventDate } : {}),
      ...(endDate !== undefined ? { endDate } : {}),
      ...(d.location !== undefined ? { location: d.location } : {}),
      ...(d.capacity !== undefined ? { capacity: d.capacity } : {}),
      ...(d.description !== undefined ? { description: d.description || null } : {}),
      ...(d.invitedProject !== undefined ? { invitedProject: d.invitedProject || null } : {}),
      ...(d.experts !== undefined ? { experts: d.experts || null } : {}),
      ...(coverImage !== undefined ? { coverImage } : {}),
      ...(d.isPublished !== undefined ? { isPublished: d.isPublished } : {}),
    },
  });

  if (coverImage !== undefined && previous.coverImage && previous.coverImage !== updated.coverImage) {
    await deleteUploadedFile(previous.coverImage);
  }

  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "EVENT_UPDATED",
    entityType: "Event",
    entityId: id,
    details: auditDetails(d),
  });

  return NextResponse.json({ ok: true, id: updated.id });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const event = await prisma.event.findUnique({
    where: { id },
    select: { coverImage: true },
  });
  if (!event) {
    return NextResponse.json({ error: "Événement introuvable." }, { status: 404 });
  }

  await prisma.event.delete({ where: { id } });
  await deleteUploadedFile(event.coverImage);

  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "EVENT_DELETED",
    entityType: "Event",
    entityId: id,
  });

  return NextResponse.json({ ok: true });
}
