import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit, auditDetails } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({
  role: z.enum(["VISITOR", "FOUNDER", "PARTNER", "ADMIN"]).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  const { id } = await params;
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ error: "Utilisateur introuvable" }, { status: 404 });
  }

  const actingUserId = (session!.user as { id?: string }).id;
  const nextRole = parsed.data.role ?? target.role;
  const nextActive = parsed.data.isActive ?? target.isActive;

  // An administrator must not lock themselves out of the console.
  if (actingUserId === id && (nextRole !== "ADMIN" || !nextActive)) {
    return NextResponse.json({ error: "Vous ne pouvez pas modifier votre propre accès administrateur." }, { status: 409 });
  }

  // Always keep at least one active administrator.
  if (target.role === "ADMIN" && (nextRole !== "ADMIN" || !nextActive)) {
    const activeAdmins = await prisma.user.count({ where: { role: "ADMIN", isActive: true } });
    if (activeAdmins <= 1) {
      return NextResponse.json({ error: "Impossible de rétrograder ou désactiver le dernier administrateur actif." }, { status: 409 });
    }
  }

  await prisma.user.update({
    where: { id },
    data: { role: nextRole, isActive: nextActive },
  });

  await logAudit({
    userId: actingUserId,
    action: "USER_ACCESS_CHANGED",
    entityType: "User",
    entityId: id,
    details: auditDetails({
      before: { role: target.role, isActive: target.isActive },
      after: { role: nextRole, isActive: nextActive },
    }),
  });

  return NextResponse.json({ ok: true });
}
