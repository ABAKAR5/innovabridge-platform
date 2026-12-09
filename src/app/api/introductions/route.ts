import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { logAudit } from "@/lib/audit";

const schema = z.object({ projectId: z.string(), reason: z.string().min(5) });

export async function POST(req: NextRequest) {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;
  if (!user?.id || user.role !== "PARTNER") return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const org = await prisma.organization.findFirst({ where: { userId: user.id } });
  if (!org || !org.isValidated) return NextResponse.json({ error: "Organisation non validée" }, { status: 403 });

  const intro = await prisma.introduction.create({
    data: { projectId: parsed.data.projectId, organizationId: org.id, status: "REQUESTED", reason: parsed.data.reason },
  });
  await logAudit({ userId: user.id, action: "INTRODUCTION_REQUESTED", entityType: "Introduction", entityId: intro.id });
  return NextResponse.json({ ok: true });
}
