import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(2).max(200).optional(),
  type: z.enum(["CALL_FOR_PROJECTS", "CONTEST", "TRAINING", "OTHER"]).optional(),
  description: z.string().min(5).max(5000).optional(),
  deadline: z.string().nullable().optional(),
  link: z.union([z.string().url(), z.literal("")]).nullable().optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const data = parsed.data;
  const existing = await prisma.opportunity.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Opportunité introuvable" }, { status: 404 });

  const updated = await prisma.opportunity.update({
    where: { id },
    data: {
      ...(data.title !== undefined ? { title: data.title } : {}),
      ...(data.type !== undefined ? { type: data.type } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
      ...(data.deadline !== undefined ? { deadline: data.deadline ? new Date(data.deadline) : null } : {}),
      ...(data.link !== undefined ? { link: data.link || null } : {}),
      ...(data.isPublished !== undefined ? { isPublished: data.isPublished } : {}),
    },
  });

  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: data.isPublished !== undefined && data.isPublished !== existing.isPublished
      ? "OPPORTUNITY_PUBLICATION_CHANGED"
      : "OPPORTUNITY_UPDATED",
    entityType: "Opportunity",
    entityId: id,
    details: auditDetails(data),
  });

  return NextResponse.json({ ok: true, id: updated.id });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.opportunity.delete({ where: { id } });
  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "OPPORTUNITY_DELETED",
    entityType: "Opportunity",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
