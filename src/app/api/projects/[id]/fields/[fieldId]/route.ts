import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string; fieldId: string }> }) {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;
  if (!user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id, fieldId } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project || (project.ownerId !== user.id && user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  const body = await req.json();
  const visibility = body.visibility;
  if (!["PRIVATE", "PARTNERS_ONLY", "PUBLIC"].includes(visibility)) {
    return NextResponse.json({ error: "Visibilité invalide" }, { status: 400 });
  }

  const before = await prisma.projectField.findUnique({ where: { id: fieldId } });
  await prisma.projectField.update({ where: { id: fieldId }, data: { visibility } });
  await logAudit({
    userId: user.id,
    action: "FIELD_VISIBILITY_CHANGED",
    entityType: "ProjectField",
    entityId: fieldId,
    details: auditDetails({ projectId: id, before: before?.visibility, after: visibility }),
  });
  return NextResponse.json({ ok: true });
}
