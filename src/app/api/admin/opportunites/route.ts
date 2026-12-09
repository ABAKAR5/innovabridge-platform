import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  title: z.string().min(2).max(200),
  type: z.enum(["CALL_FOR_PROJECTS", "CONTEST", "TRAINING", "OTHER"]),
  description: z.string().min(5).max(5000),
  deadline: z.string().optional().nullable(),
  link: z.string().url().optional().or(z.literal("")).nullable(),
  isPublished: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const data = parsed.data;
  const opp = await prisma.opportunity.create({
    data: {
      title: data.title,
      type: data.type,
      description: data.description,
      deadline: data.deadline ? new Date(data.deadline) : null,
      link: data.link || null,
      isPublished: data.isPublished ?? false,
    },
  });

  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "OPPORTUNITY_CREATED",
    entityType: "Opportunity",
    entityId: opp.id,
    details: auditDetails({ title: data.title, type: data.type, isPublished: opp.isPublished }),
  });

  return NextResponse.json({ ok: true, id: opp.id });
}
