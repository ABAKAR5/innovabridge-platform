import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  status: z.enum(["RECEIVED", "EVALUATION", "ORIENTED", "ACCOMPANIED", "INTRODUCED", "PRESENTED", "FOLLOWUP", "CLOSED"]).optional(),
  assignedPole: z.enum(["INCUBATION", "INVEST", "PARTNERS", "LAB", "ACADEMY", "EVENTS"]).nullable().optional(),
  assignedStaffId: z.string().nullable().optional(),
  internalNotes: z.string().max(5000).optional(),
  message: z.string().max(2000).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const project = await prisma.project.findUnique({ where: { id }, include: { consents: true } });
  if (!project) return NextResponse.json({ error: "Projet introuvable" }, { status: 404 });

  const data = parsed.data;
  if (data.isPublished && !project.consents.some((c) => c.consentType === "PUBLICATION")) {
    return NextResponse.json({ error: "Consentement de publication absent : publication impossible." }, { status: 409 });
  }

  const updated = await prisma.project.update({
    where: { id },
    data: {
      ...(data.status ? { status: data.status as never } : {}),
      ...(data.assignedPole !== undefined ? { assignedPole: data.assignedPole as never } : {}),
      ...(data.assignedStaffId !== undefined ? { assignedStaffId: data.assignedStaffId } : {}),
      ...(data.internalNotes !== undefined ? { internalNotes: data.internalNotes } : {}),
      ...(data.isPublished !== undefined ? { isPublished: data.isPublished } : {}),
    },
  });

  const userId = (session!.user as { id?: string }).id;
  await logAudit({ userId, action: data.isPublished !== undefined ? "PROJECT_PUBLICATION_CHANGED" : "PROJECT_UPDATED", entityType: "Project", entityId: id, details: auditDetails({ ...data, message: data.message ? "message envoyé au porteur" : undefined }) });

  return NextResponse.json({ ok: true, id: updated.id });
}
