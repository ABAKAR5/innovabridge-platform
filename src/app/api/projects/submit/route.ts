import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { saveUploadedFiles } from "@/lib/upload";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { logAudit } from "@/lib/audit";
import { createAccountToken } from "@/lib/account-token";
import { sendMail } from "@/lib/mail";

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
    let isNewUser = false;
    let user = await prisma.user.findUnique({ where: { email: parsed.ownerEmail } });
    if (!user) {
      isNewUser = true;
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

    // Save files and link them to the project so the admin (and the owner) can open them.
    if (files.length > 0) {
      const saved = await saveUploadedFiles(files);
      await prisma.projectAttachment.createMany({
        data: saved.map((file) => ({
          projectId: project.id,
          filename: file.filename,
          originalName: file.originalName,
          mimeType: file.mimeType,
          size: file.size,
        })),
      });
    }

    // A brand-new founder needs a way to define a password and reach /dashboard.
    let activationUrl: string | undefined;
    if (isNewUser) {
      const { token } = await createAccountToken(
        user.id,
        "ACTIVATION",
        7 * 24 * 60 * 60 * 1000
      );
      activationUrl = `${req.nextUrl.origin}/definir-mot-de-passe?token=${token}`;

      try {
        await sendMail({
          to: user.email,
          subject: "Activez votre espace porteur INNOVA BRIDGE",
          text: [
            `Bonjour ${user.fullName},`,
            "",
            `Votre projet « ${parsed.title} » a bien été reçu.`,
            "Pour définir votre mot de passe et accéder à votre espace porteur, ouvrez ce lien :",
            activationUrl,
            "",
            "Ce lien est valable 7 jours.",
            "",
            "INNOVA BRIDGE",
          ].join("\n"),
        });
      } catch (mailError) {
        console.error("[PROJECT] activation e-mail failed", mailError);
      }
    }

    await logAudit({
      userId: user.id,
      action: "PROJECT_SUBMITTED",
      entityType: "Project",
      entityId: project.id,
      details: isNewUser ? "Compte porteur créé, activation requise" : null,
    });

    return NextResponse.json({
      ok: true,
      projectId: project.id,
      ...(activationUrl ? { activationUrl } : {}),
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
