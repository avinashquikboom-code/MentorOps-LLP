import { prisma } from "./prisma";
import type { TokenPayload } from "./jwt";

export async function logActivity(
  user: TokenPayload | null,
  action: string,
  entity: string,
  entityId?: string,
  details?: string
) {
  try {
    await prisma.activityLog.create({
      data: {
        userId: user?.userId ?? null,
        userName: user?.name ?? "System",
        action,
        entity,
        entityId: entityId ?? null,
        details: details ?? null,
      },
    });
  } catch (err) {
    console.error("Audit log error:", err);
  }
}
