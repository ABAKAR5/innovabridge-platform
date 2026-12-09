import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({ accept: z.boolean() });

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const user = session?.user as { id?: string } | undefined;
  if (!user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { id } = await params;
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const intro = await prisma.introduction.findUnique({ where: { id }, include: { project: true } });
  if (!intro || intro.project.ownerId !== user.id || intro.status !== "APPROVED_BY_ADMIN") {
    return NextResponse.json({ error: "Action impossible" }, { status: 403 });
  }

  await prisma.introduction.update({
    where: { id },
    data: { status: parsed.data.accept ? "ACCEPTED_BY_FOUNDER" : "REJECTED" },
  });
  await logAudit({ userId: user.id, action: parsed.data.accept ? "INTRODUCTION_ACCEPTED_BY_FOUNDER" : "INTRODUCTION_REJECTED_BY_FOUNDER", entityType: "Introduction", entityId: id });
  return NextResponse.json({ ok: true });
}
