import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createAccountToken } from "@/lib/account-token";
import { sendMail } from "@/lib/mail";
import { logAudit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({ email: z.string().email() });

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "unknown";
  if (!rateLimit(`forgot:${ip}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Trop de tentatives. Réessayez plus tard." },
      { status: 429 }
    );
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  let devUrl: string | undefined;

  // The answer is identical whether the account exists or not (no account enumeration).
  if (user && rateLimit(`forgot-email:${email}`, 3, 15 * 60 * 1000)) {
    const { token } = await createAccountToken(
      user.id,
      "PASSWORD_RESET",
      60 * 60 * 1000
    );
    const resetUrl = `${req.nextUrl.origin}/definir-mot-de-passe?token=${token}`;

    try {
      await sendMail({
        to: user.email,
        subject: "Réinitialisez votre mot de passe INNOVA BRIDGE",
        text: [
          `Bonjour ${user.fullName},`,
          "",
          "Vous avez demandé à réinitialiser votre mot de passe.",
          "Ouvrez ce lien pour en définir un nouveau :",
          resetUrl,
          "",
          "Ce lien est valable 1 heure. Si vous n'êtes pas à l'origine de cette demande, ignorez ce message.",
          "",
          "INNOVA BRIDGE",
        ].join("\n"),
      });
    } catch (mailError) {
      console.error("[FORGOT PASSWORD] e-mail failed", mailError);
    }

    if (process.env.NODE_ENV !== "production") devUrl = resetUrl;

    await logAudit({
      userId: user.id,
      action: "PASSWORD_RESET_REQUESTED",
      entityType: "User",
      entityId: user.id,
    });
  }

  return NextResponse.json({ ok: true, ...(devUrl ? { devUrl } : {}) });
}
