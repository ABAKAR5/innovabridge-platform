import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  isValidated: z.boolean().optional(),
  displayConsent: z.boolean().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const before = await prisma.organization.findUnique({ where: { id } });
  if (!before) return NextResponse.json({ error: "Organisation introuvable" }, { status: 404 });

  await prisma.organization.update({ where: { id }, data: parsed.data });
  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: parsed.data.displayConsent !== undefined ? "PARTNER_DISPLAY_CONSENT_CHANGED" : "PARTNER_UPDATED",
    entityType: "Organization",
    entityId: id,
    details: auditDetails({
      before: { isValidated: before.isValidated, displayConsent: before.displayConsent },
      after: { isValidated: parsed.data.isValidated ?? before.isValidated, displayConsent: parsed.data.displayConsent ?? before.displayConsent },
    }),
  });

  return NextResponse.json({ ok: true });
}
