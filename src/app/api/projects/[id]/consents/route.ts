import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  type: z.enum(["publication", "weekly"]),
  accepted: z.boolean(),
});

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const user = session?.user as { id?: string } | undefined;
  if (!user?.id) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });

  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project || project.ownerId !== user.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Données invalides" }, { status: 400 });

  const consentType = parsed.data.type === "publication" ? "PUBLICATION" : "WEEKLY_PRESENTATION";

  // Removing an accepted consent immediately revokes publication eligibility.
  await prisma.consent.deleteMany({ where: { projectId: id, consentType } });

  if (parsed.data.accepted) {
    await prisma.consent.create({
      data: {
        projectId: id,
        consentType,
        consentTextSnapshot: consentType === "PUBLICATION"
          ? "J'autorise la publication de ce projet dans le catalogue public."
          : "J'autorise la présentation publique lors d'un INNOVA BRIDGE WEEKLY.",
      },
    });
  }

  if (consentType === "PUBLICATION" && !parsed.data.accepted) {
    await prisma.project.update({ where: { id }, data: { isPublished: false } });
  }

  await logAudit({
    userId: user.id,
    action: parsed.data.accepted ? "CONSENT_ACCEPTED" : "CONSENT_REVOKED",
    entityType: "Consent",
    entityId: id,
    details: auditDetails({ consentType, projectId: id }),
  });

  return NextResponse.json({ ok: true });
}
