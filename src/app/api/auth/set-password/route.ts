import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { findValidAccountToken } from "@/lib/account-token";
import { logAudit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  token: z.string().min(20).max(256),
  password: z.string().min(8).max(128),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(`set-password:${ip}`, 10, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Trop de tentatives. Réessayez plus tard." },
      { status: 429 }
    );
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Mot de passe invalide (8 caractères minimum)." },
      { status: 400 }
    );
  }

  const record = await findValidAccountToken(parsed.data.token);
  if (!record) {
    return NextResponse.json(
      { error: "Lien invalide ou expiré. Demandez un nouveau lien." },
      { status: 400 }
    );
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash, emailVerifiedAt: new Date() },
    }),
    // Invalidate every other pending link for this account.
    prisma.accountToken.updateMany({
      where: { userId: record.userId, usedAt: null },
      data: { usedAt: new Date() },
    }),
  ]);

  await logAudit({
    userId: record.userId,
    action: "PASSWORD_SET",
    entityType: "User",
    entityId: record.userId,
  });

  return NextResponse.json({ ok: true });
}
