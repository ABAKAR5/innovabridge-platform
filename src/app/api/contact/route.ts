import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { logAudit } from "@/lib/audit";

const schema = z.object({
  senderName: z.string().min(2).max(120),
  senderContact: z.string().min(3).max(120),
  subject: z.string().min(2).max(200),
  content: z.string().min(5).max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);
    const msg = await prisma.contactMessage.create({ data });
    await logAudit({ action: "CONTACT_MESSAGE_RECEIVED", entityType: "ContactMessage", entityId: msg.id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
