import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { saveUploadedFiles } from "@/lib/upload";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { logAudit } from "@/lib/audit";

const schema = z.object({
  ownerName: z.string().min(2).max(120),
  ownerEmail: z.string().email(),
  ownerPhone: z.string().optional(),
  title: z.string().min(2).max(200),
  domain: z.string().min(2).max(60),
  stage: z.enum(["IDEA", "PROTOTYPE", "IN_PROGRESS"]),
  mainNeed: z.enum(["ADVICE", "PARTNER", "FUNDING", "TRAINING"]),
  problem: z.string().min(5).max(5000),
  solution: z.string().min(5).max(5000),
  consentData: z.string().optional(),
  consentPublish: z.string().optional(),
  consentCatalog: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files").filter((f): f is File => f instanceof File);

    const parsed = schema.parse({
      ownerName: formData.get("ownerName"),
      ownerEmail: formData.get("ownerEmail"),
      ownerPhone: formData.get("ownerPhone") || undefined,
      title: formData.get("title"),
      domain: formData.get("domain"),
      stage: formData.get("stage"),
      mainNeed: formData.get("mainNeed"),
      problem: formData.get("problem"),
      solution: formData.get("solution"),
      consentData: formData.get("consentData") || undefined,
      consentPublish: formData.get("consentPublish") || undefined,
      consentCatalog: formData.get("consentCatalog") || undefined,
    });

    if (!parsed.consentData) {
      return NextResponse.json({ error: "Consentement requis" }, { status: 400 });
    }

    // Find or create user (guest founder)
    let user = await prisma.user.findUnique({ where: { email: parsed.ownerEmail } });
    if (!user) {
      const passwordHash = await bcrypt.hash(crypto.randomUUID(), 10);
      user = await prisma.user.create({
        data: {
          fullName: parsed.ownerName,
          email: parsed.ownerEmail,
          phone: parsed.ownerPhone,
          passwordHash,
          role: "FOUNDER",
        },
      });
    }

    const project = await prisma.project.create({
      data: {
        ownerId: user.id,
        title: parsed.title,
        domain: parsed.domain,
        stage: parsed.stage,
        mainNeed: parsed.mainNeed,
        status: "RECEIVED",
      },
    });

    // Project fields with visibility
    await prisma.projectField.createMany({
      data: [
        { projectId: project.id, fieldName: "problem", fieldValue: parsed.problem, visibility: "PRIVATE" },
        { projectId: project.id, fieldName: "solution", fieldValue: parsed.solution, visibility: "PRIVATE" },
        { projectId: project.id, fieldName: "title", fieldValue: parsed.title, visibility: "PRIVATE" },
        { projectId: project.id, fieldName: "domain", fieldValue: parsed.domain, visibility: "PRIVATE" },
        { projectId: project.id, fieldName: "stage", fieldValue: parsed.stage, visibility: "PRIVATE" },
      ],
    });

    // Consents
    const consentText = "J'accepte le traitement de mes données par INNOVA BRIDGE.";
    await prisma.consent.create({
      data: {
        projectId: project.id,
        consentType: "DATA_PROCESSING",
        consentTextSnapshot: consentText,
      },
    });

    if (parsed.consentPublish) {
      await prisma.consent.create({
        data: {
          projectId: project.id,
          consentType: "WEEKLY_PRESENTATION",
          consentTextSnapshot: "J'autorise la présentation publique de mon projet lors d'un WEEKLY.",
        },
      });
    }

    if (parsed.consentCatalog) {
      await prisma.consent.create({
        data: {
          projectId: project.id,
          consentType: "PUBLICATION",
          consentTextSnapshot: "J'autorise la publication de ce projet dans le catalogue public (champs PUBLIC uniquement).",
        },
      });
    }

    // Save files (metadata only stored in internal notes for MVP)
    if (files.length > 0) {
      const saved = await saveUploadedFiles(files);
      await prisma.project.update({
        where: { id: project.id },
        data: { internalNotes: `Fichiers: ${saved.map((f) => f.filename).join(", ")}` },
      });
    }

    await logAudit({
      userId: user.id,
      action: "PROJECT_SUBMITTED",
      entityType: "Project",
      entityId: project.id,
    });

    return NextResponse.json({ ok: true, projectId: project.id });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
