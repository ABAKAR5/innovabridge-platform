import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import bcrypt from "bcryptjs";
import { z } from "zod";

const ROLES = ["VISITOR", "FOUNDER", "PARTNER", "ADMIN"] as const;

const schema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  email: z.string().trim().email().optional(),
  phone: z.string().trim().max(40).optional().nullable(),
  role: z.enum(ROLES).optional(),
  isActive: z.boolean().optional(),
  // An empty string means "keep the current password".
  password: z.union([z.string().min(8).max(128), z.literal("")]).optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données invalides. Vérifiez le nom, l'e-mail et le mot de passe (8 caractères minimum)." },
      { status: 400 }
    );
  }

  const { id } = await params;
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 404 });
  }

  const actingUserId = (session!.user as { id?: string }).id;
  const nextRole = parsed.data.role ?? target.role;
  const nextActive = parsed.data.isActive ?? target.isActive;
  const nextEmail = (parsed.data.email ?? target.email).toLowerCase();

  if (nextEmail !== target.email) {
    const existing = await prisma.user.findUnique({ where: { email: nextEmail } });
    if (existing && existing.id !== id) {
      return NextResponse.json({ error: "Cette adresse e-mail est déjà utilisée." }, { status: 409 });
    }
  }

  // An administrator must not lock themselves out of the console.
  if (actingUserId === id && (nextRole !== "ADMIN" || !nextActive)) {
    return NextResponse.json(
      { error: "Vous ne pouvez pas retirer votre propre accès administrateur." },
      { status: 409 }
    );
  }

  // Always keep at least one active administrator.
  if (target.role === "ADMIN" && target.isActive && (nextRole !== "ADMIN" || !nextActive)) {
    const activeAdmins = await prisma.user.count({ where: { role: "ADMIN", isActive: true } });
    if (activeAdmins <= 1) {
      return NextResponse.json(
        { error: "Impossible de rétrograder ou désactiver le dernier administrateur actif." },
        { status: 409 }
      );
    }
  }

  const passwordChanged = Boolean(parsed.data.password);
  const passwordHash = passwordChanged
    ? await bcrypt.hash(parsed.data.password as string, 12)
    : target.passwordHash;

  const updated = await prisma.user.update({
    where: { id },
    data: {
      fullName: parsed.data.fullName ?? target.fullName,
      email: nextEmail,
      phone:
        parsed.data.phone === undefined ? target.phone : parsed.data.phone?.trim() || null,
      role: nextRole,
      isActive: nextActive,
      passwordHash,
    },
  });

  await logAudit({
    userId: actingUserId,
    action: "USER_UPDATED",
    entityType: "User",
    entityId: id,
    details: auditDetails({
      before: {
        fullName: target.fullName,
        email: target.email,
        phone: target.phone,
        role: target.role,
        isActive: target.isActive,
      },
      after: {
        fullName: updated.fullName,
        email: updated.email,
        phone: updated.phone,
        role: updated.role,
        isActive: updated.isActive,
      },
      passwordChanged,
    }),
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const actingUserId = (session!.user as { id?: string }).id;

  if (actingUserId === id) {
    return NextResponse.json(
      { error: "Vous ne pouvez pas supprimer votre propre compte." },
      { status: 409 }
    );
  }

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 404 });
  }

  if (target.role === "ADMIN" && target.isActive) {
    const activeAdmins = await prisma.user.count({ where: { role: "ADMIN", isActive: true } });
    if (activeAdmins <= 1) {
      return NextResponse.json(
        { error: "Impossible de supprimer le dernier administrateur actif." },
        { status: 409 }
      );
    }
  }

  await prisma.user.delete({ where: { id } });

  await logAudit({
    userId: actingUserId,
    action: "USER_DELETED",
    entityType: "User",
    entityId: id,
    details: auditDetails({
      fullName: target.fullName,
      email: target.email,
      role: target.role,
    }),
  });

  return NextResponse.json({ ok: true });
}
