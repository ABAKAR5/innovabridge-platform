import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  phone: z.string().optional(),
  role: z.enum(["FOUNDER", "PARTNER"]),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(`register:${ip}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de tentatives. Réessayez plus tard." }, { status: 429 });
  }

  try {
    const body = await req.json();
    const data = schema.parse(body);

    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
      return NextResponse.json({ error: "Cet e-mail est déjà utilisé." }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = await prisma.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        passwordHash,
        role: data.role,
      },
    });

    // Simulated email verification (log in dev)
    console.log(`[EMAIL VERIFICATION] To: ${data.email} — lien: http://localhost:3000/verify-email?token=${user.id}`);

    // Create organization for partners
    if (data.role === "PARTNER") {
      await prisma.organization.create({
        data: {
          userId: user.id,
          name: data.fullName,
          type: "COMPANY",
          isValidated: false,
          displayConsent: false,
        },
      });
    }

    return NextResponse.json({ ok: true, message: "Inscription réussie. Vérifiez votre e-mail." });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
