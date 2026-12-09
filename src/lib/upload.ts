import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import crypto from "crypto";

const MAX_SIZE = 5 * 1024 * 1024; // 5 Mo
const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

export type SavedFile = { filename: string; originalName: string; mimeType: string; size: number };
export type SavedImage = { filename: string; url: string; mimeType: string; size: number };

export async function saveUploadedFiles(files: File[]): Promise<SavedFile[]> {
  const uploadDir = path.join(process.cwd(), "uploads");
  await mkdir(uploadDir, { recursive: true });

  const saved: SavedFile[] = [];
  for (const file of files) {
    if (file.size === 0) continue;
    if (file.size > MAX_SIZE) throw new Error(`Fichier trop volumineux: ${file.name}`);
    if (!ALLOWED_MIME.has(file.type)) throw new Error(`Type non autorisé: ${file.type}`);
    const ext = path.extname(file.name) || "";
    const filename = crypto.randomUUID() + ext;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadDir, filename), buffer);
    saved.push({ filename, originalName: file.name, mimeType: file.type, size: file.size });
  }
  return saved;
}

/** Store an image in a public, app-served folder for content such as event posters. */
export async function saveUploadedImage(file: File, folder = "events"): Promise<SavedImage> {
  if (file.size === 0) throw new Error("Le fichier est vide.");
  if (file.size > MAX_SIZE) throw new Error("L'image dépasse la limite de 5 Mo.");
  const ext = IMAGE_EXTENSIONS[file.type];
  if (!ext) throw new Error("Format d'image non autorisé. Utilisez JPG, PNG, WebP ou GIF.");

  const safeFolder = folder
    .split("/")
    .filter(Boolean)
    .filter((segment) => /^[a-zA-Z0-9_-]+$/.test(segment))
    .join("/");
  if (!safeFolder) throw new Error("Dossier d'import invalide.");

  const filename = crypto.randomUUID() + ext;
  const uploadDir = path.join(process.cwd(), "uploads", safeFolder);
  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, filename), Buffer.from(await file.arrayBuffer()));

  return {
    filename,
    url: `/api/uploads/${safeFolder}/${filename}`,
    mimeType: file.type,
    size: file.size,
  };
}

/** Remove an app-uploaded file when its database reference is replaced or deleted. */
export async function deleteUploadedFile(url?: string | null): Promise<void> {
  if (!url?.startsWith("/api/uploads/")) return;

  const segments = url.slice("/api/uploads/".length).split("/");
  if (segments.length === 0 || segments.some((segment) => !/^[a-zA-Z0-9._-]+$/.test(segment))) {
    return;
  }

  const uploadRoot = path.join(process.cwd(), "uploads");
  const filePath = path.join(uploadRoot, ...segments);
  if (!filePath.startsWith(`${uploadRoot}${path.sep}`)) return;

  await unlink(filePath).catch(() => {
    // The file may already be gone; the database reference is still cleared.
  });
}
