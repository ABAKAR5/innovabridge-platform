import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;
  const { id } = await params;
  const { attended } = await req.json();
  if (typeof attended !== "boolean") return NextResponse.json({ error: "Valeur invalide" }, { status: 400 });
  await prisma.registration.update({ where: { id }, data: { attended } });
  await logAudit({ userId: (session!.user as { id?: string }).id, action: "ATTENDANCE_UPDATED", entityType: "Registration", entityId: id, details: attended ? "présent" : "absent" });
  return NextResponse.json({ ok: true });
}
