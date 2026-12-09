import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  phone: z.string().max(40).optional().nullable(),
});

export async function PATCH(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const userId = (session!.user as { id?: string }).id;
  if (!userId) return NextResponse.json({ error: "Session invalide" }, { status: 401 });

  await prisma.user.update({
    where: { id: userId },
    data: {
      fullName: parsed.data.fullName,
      phone: parsed.data.phone || null,
    },
  });

  await logAudit({
    userId,
    action: "PROFILE_UPDATED",
    entityType: "User",
    entityId: userId,
    details: auditDetails({ fullName: parsed.data.fullName, phone: parsed.data.phone || null }),
  });

  return NextResponse.json({ ok: true });
}
