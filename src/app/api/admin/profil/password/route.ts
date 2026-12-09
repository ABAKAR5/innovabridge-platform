import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(128),
});

export async function PATCH(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const userId = (session!.user as { id?: string }).id;
  if (!userId) return NextResponse.json({ error: "Session invalide" }, { status: 401 });
  if (!rateLimit(`password-change:${userId}`, 5, 5 * 60 * 1000)) {
    return NextResponse.json({ error: "Trop de tentatives, veuillez patienter 5 minutes." }, { status: 429 });
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Le nouveau mot de passe doit contenir au moins 8 caractères." }, { status: 400 });

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 });

  const matches = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
  if (!matches) return NextResponse.json({ error: "Mot de passe actuel incorrect." }, { status: 400 });
  if (parsed.data.newPassword === parsed.data.currentPassword) {
    return NextResponse.json({ error: "Choisissez un nouveau mot de passe différent." }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
  await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
  await logAudit({
    userId,
    action: "PASSWORD_CHANGED",
    entityType: "User",
    entityId: userId,
  });

  return NextResponse.json({ ok: true });
}
