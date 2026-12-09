import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  email: z.string().email().optional().or(z.literal("")),
  profileType: z.string().min(2).max(60),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Find the next published event
    const event = await prisma.event.findFirst({
      where: { isPublished: true, eventDate: { gte: new Date() } },
      orderBy: { eventDate: "asc" },
    });

    if (!event) {
      return NextResponse.json({ error: "Aucun événement à venir" }, { status: 400 });
    }

    if (event.capacity) {
      const count = await prisma.registration.count({ where: { eventId: event.id } });
      if (count >= event.capacity) {
        return NextResponse.json({ error: "Événement complet" }, { status: 400 });
      }
    }

    await prisma.registration.create({
      data: {
        eventId: event.id,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || "",
        profileType: data.profileType,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Données invalides" }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
