import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(2),
  eventDate: z.string().min(4),
  endDate: z.string().optional().nullable(),
  location: z.string().min(2),
  capacity: z.number().int().min(1),
  description: z.string().optional(),
  invitedProject: z.string().optional(),
  experts: z.string().optional(),
  coverImage: z.string().max(500).optional().nullable(),
  isPublished: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  const d = parsed.data;

  const event = await prisma.event.create({
    data: {
      title: d.title,
      eventDate: new Date(d.eventDate),
      endDate: d.endDate ? new Date(d.endDate) : null,
      location: d.location,
      capacity: d.capacity,
      description: d.description || null,
      invitedProject: d.invitedProject || null,
      experts: d.experts || null,
      coverImage: d.coverImage || null,
      isPublished: d.isPublished || false,
    },
  });
  await logAudit({ userId: (session!.user as { id?: string }).id, action: "EVENT_CREATED", entityType: "Event", entityId: event.id });
  return NextResponse.json({ ok: true, id: event.id });
}
