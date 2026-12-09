import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";
import { z } from "zod";

const schema = z.object({ isRead: z.boolean().optional().default(true) });

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  await prisma.contactMessage.update({ where: { id }, data: { isRead: parsed.data.isRead } });
  await logAudit({
    userId: (session!.user as { id?: string }).id,
    action: parsed.data.isRead ? "MESSAGE_MARKED_READ" : "MESSAGE_MARKED_UNREAD",
    entityType: "ContactMessage",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
