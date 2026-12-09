import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Admin user
  const adminEmail = process.env.ADMIN_EMAIL || "admin@innovabridge.org";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe!2027";
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash, role: "ADMIN" },
    create: {
      fullName: "Administrateur INNOVA BRIDGE",
      email: adminEmail,
      passwordHash,
      role: "ADMIN",
      language: "fr",
    },
  });
  console.log("Admin seeded:", adminEmail);

  // Inaugural WEEKLY event
  const eventDate = new Date("2027-01-16T15:00:00+01:00");
  const existing = await prisma.event.findFirst({ where: { eventDate } });
  if (!existing) {
    await prisma.event.create({
      data: {
        title: "INNOVA BRIDGE WEEKLY - Lancement",
        eventDate,
        location: "Abéché, Tchad",
        capacity: 40,
        description: "Premier INNOVA BRIDGE WEEKLY : accueil, présentation, pitch, échanges, experts, réseautage.",
        coverImage: "/images/acceiu_img.png",
        isPublished: true,
      },
    });
    console.log("Inaugural event seeded");
  } else if (!existing.coverImage) {
    await prisma.event.update({
      where: { id: existing.id },
      data: { coverImage: "/images/acceiu_img.png" },
    });
    console.log("Inaugural event cover image updated");
  }

  console.log("Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
