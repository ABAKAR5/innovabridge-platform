import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  title: z.string().min(2).max(200),
  type: z.enum(["CALL_FOR_PROJECTS", "CONTEST", "TRAINING", "OTHER"]),
  description: z.string().min(10).max(5000),
  deadline: z.string().optional().nullable(),
  link: z.string().url().optional().or(z.literal("")).nullable(),
  submittedByName: z.string().min(2).max(120),
  submittedByContact: z.string().min(3).max(160),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(`opportunity-proposal:${ip}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Trop de propositions envoyées. Réessayez plus tard." },
      { status: 429 }
    );
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const data = parsed.data;
  const deadline = data.deadline ? new Date(data.deadline) : null;
  if (deadline && Number.isNaN(deadline.getTime())) {
    return NextResponse.json({ error: "Date limite invalide." }, { status: 400 });
  }

  // A public proposal is stored as a draft: the admin reviews it before publishing.
  const opportunity = await prisma.opportunity.create({
    data: {
      title: data.title,
      type: data.type,
      description: data.description,
      deadline,
      link: data.link || null,
      isPublished: false,
      submittedByName: data.submittedByName,
      submittedByContact: data.submittedByContact,
    },
  });

  await logAudit({
    action: "OPPORTUNITY_PROPOSED",
    entityType: "Opportunity",
    entityId: opportunity.id,
    details: auditDetails({
      title: data.title,
      type: data.type,
      submittedByContact: data.submittedByContact,
    }),
  });

  return NextResponse.json({ ok: true });
}
