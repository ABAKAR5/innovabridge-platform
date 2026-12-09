import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  status: z.enum(["APPROVED_BY_ADMIN", "REJECTED", "ACCEPTED_BY_FOUNDER"]),
  rejectionReason: z.string().max(1000).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;
  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  await prisma.introduction.update({
    where: { id },
    data: { status: parsed.data.status as never, ...(parsed.data.rejectionReason ? { rejectionReason: parsed.data.rejectionReason } : {}) },
  });
  await logAudit({ userId: (session!.user as { id?: string }).id, action: "INTRODUCTION_STATUS_CHANGED", entityType: "Introduction", entityId: id, details: auditDetails(parsed.data) });
  return NextResponse.json({ ok: true });
}
