import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function requireAdminApi() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;
  if (!session || role !== "ADMIN") {
    return {
      session: null,
      error: NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 }),
    };
  }
  return { session, error: null };
}
