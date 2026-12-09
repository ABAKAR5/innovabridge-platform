import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  await prisma.organization.update({ where: { id }, data: { isValidated: true } });
  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "PARTNER_VALIDATED",
    entityType: "Organization",
    entityId: id,
  });

  return NextResponse.json({ ok: true });
}
