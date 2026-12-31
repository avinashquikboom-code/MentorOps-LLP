"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logActivity = logActivity;
const prisma_1 = require("./prisma");
async function logActivity(user, action, entity, entityId, details) {
    try {
        await prisma_1.prisma.activityLog.create({
            data: {
                userId: user?.userId ?? null,
                userName: user?.name ?? "System",
                action,
                entity,
                entityId: entityId ?? null,
                details: details ?? null,
            },
        });
    }
    catch (err) {
        console.error("Audit log error:", err);
    }
}
