import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().nullable(),
  password: z.string().min(8).max(128),
  role: z.enum(["VISITOR", "FOUNDER", "PARTNER", "ADMIN"]),
});

export async function POST(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données invalides. Vérifiez le nom, l'e-mail et le mot de passe (8 caractères minimum)." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Cette adresse e-mail est déjà utilisée." }, { status: 409 });
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await prisma.user.create({
    data: {
      fullName: parsed.data.fullName,
      email,
      phone: parsed.data.phone?.trim() || null,
      passwordHash,
      role: parsed.data.role,
    },
  });

  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: "USER_CREATED",
    entityType: "User",
    entityId: user.id,
    details: auditDetails({
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
    }),
  });

  return NextResponse.json({ ok: true, id: user.id });
}
