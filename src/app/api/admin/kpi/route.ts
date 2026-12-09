import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  partnerships: z.number().int().min(0),
  fundedProjects: z.number().int().min(0),
  jobsCreated: z.number().int().min(0),
  proofNote: z.string().max(2000).optional().nullable(),
});

export async function PATCH(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const kpi = await prisma.kpiManual.findFirst();
  const userId = (session!.user as { id?: string }).id;
  if (kpi) {
    await prisma.kpiManual.update({ where: { id: kpi.id }, data: { ...parsed.data, updatedBy: userId } });
  } else {
    await prisma.kpiManual.create({ data: { ...parsed.data, updatedBy: userId } });
  }

  await logAudit({ userId, action: "KPI_UPDATED", entityType: "KpiManual", entityId: kpi?.id, details: auditDetails(parsed.data) });
  return NextResponse.json({ ok: true });
}
