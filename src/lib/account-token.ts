import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export type AccountTokenType = "ACTIVATION" | "PASSWORD_RESET";

/** Hash a raw token before storing/looking it up so the database never holds usable tokens. */
export function hashAccountToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/** Create a single-use, expiring token and return the raw value (only shown/sent once). */
export async function createAccountToken(
  userId: string,
  type: AccountTokenType,
  ttlMs: number
) {
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashAccountToken(token);
  const expiresAt = new Date(Date.now() + ttlMs);

  await prisma.accountToken.create({
    data: { userId, tokenHash, type, expiresAt },
  });

  return { token, expiresAt };
}

/** Return the token record only when it exists, is unused and has not expired. */
export async function findValidAccountToken(token: string) {
  if (!token || token.length < 20) return null;

  const tokenHash = hashAccountToken(token);
  const record = await prisma.accountToken.findUnique({ where: { tokenHash } });
  if (!record || record.usedAt || record.expiresAt.getTime() <= Date.now()) {
    return null;
  }
  return record;
}
