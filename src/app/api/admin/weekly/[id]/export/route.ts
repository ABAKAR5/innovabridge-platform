import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event) return NextResponse.json({ error: "Introuvable" }, { status: 404 });

  const regs = await prisma.registration.findMany({ where: { eventId: id }, orderBy: { createdAt: "asc" } });
  const header = ["Nom", "Téléphone", "Email", "Profil", "Présent", "Date inscription"];
  const rows = regs.map((r) => [r.fullName, r.phone, r.email, r.profileType, r.attended ? "Oui" : "Non", r.createdAt.toLocaleString("fr-FR")]);
  const csv = [header, ...rows].map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\r\n");

  await logAudit({ userId: (session!.user as { id?: string }).id, action: "CSV_EXPORTED", entityType: "Event", entityId: id, details: `${regs.length} inscrits exportés` });

  return new NextResponse("\uFEFF" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="emargement-${event.title.replace(/[^a-zA-Z0-9]/g, "-")}.csv"`,
    },
  });
}
