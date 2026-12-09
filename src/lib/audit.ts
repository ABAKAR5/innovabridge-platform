import { prisma } from "@/lib/prisma";

type AuditInput = {
  userId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: string | null;
};

export async function logAudit(input: AuditInput) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: input.userId ?? null,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        details: input.details ?? null,
      },
    });
  } catch (error) {
    console.error("[AUDIT] Failed to write audit log", error);
  }
}

export function auditDetails(obj: Record<string, unknown>) {
  return JSON.stringify(obj);
}
