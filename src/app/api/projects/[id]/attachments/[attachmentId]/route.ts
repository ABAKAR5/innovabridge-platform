import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function contentDisposition(originalName: string) {
  const fallback =
    originalName.replace(/[^\x20-\x7E]/g, "_").replace(/["\\\r\n]/g, "_") || "fichier";
  const encoded = encodeURIComponent(originalName);
  return `inline; filename="${fallback}"; filename*=UTF-8''${encoded}`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string; attachmentId: string }> }
) {
  const session = await auth();
  const user = session?.user as { id?: string; role?: string } | undefined;
  if (!user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id, attachmentId } = await params;
  const attachment = await prisma.projectAttachment.findFirst({
    where: { id: attachmentId, projectId: id },
    include: { project: { select: { ownerId: true } } },
  });

  if (!attachment) {
    return NextResponse.json({ error: "Fichier introuvable." }, { status: 404 });
  }

  // Only the project owner or an administrator can open a submitted document.
  if (user.role !== "ADMIN" && attachment.project.ownerId !== user.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  if (!/^[a-zA-Z0-9._-]+$/.test(attachment.filename)) {
    return NextResponse.json({ error: "Fichier introuvable." }, { status: 404 });
  }

  const uploadRoot = path.join(process.cwd(), "uploads");
  const filePath = path.join(uploadRoot, attachment.filename);
  if (!filePath.startsWith(`${uploadRoot}${path.sep}`)) {
    return NextResponse.json({ error: "Fichier introuvable." }, { status: 404 });
  }

  try {
    const file = await readFile(filePath);
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": attachment.mimeType || "application/octet-stream",
        "Content-Disposition": contentDisposition(attachment.originalName),
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Fichier introuvable." }, { status: 404 });
  }
}
