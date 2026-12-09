import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guards";
import { logAudit } from "@/lib/audit";
import { saveUploadedImage } from "@/lib/upload";

export async function POST(req: NextRequest) {
  const { session, error } = await requireAdminApi();
  if (error) return error;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
    }

    const saved = await saveUploadedImage(file, "events");
    await logAudit({
      userId: (session!.user as { id?: string }).id,
      action: "EVENT_COVER_UPLOADED",
      entityType: "Event",
      details: saved.filename,
    });

    return NextResponse.json({ ok: true, url: saved.url });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Import impossible." },
      { status: 400 }
    );
  }
}
