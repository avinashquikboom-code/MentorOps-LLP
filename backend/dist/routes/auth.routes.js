"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const jwt_1 = require("../lib/jwt");
const auth_1 = require("../middleware/auth");
const audit_1 = require("../lib/audit");
const router = (0, express_1.Router)();
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
});
router.post("/login", async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: "Invalid email or password format" });
        return;
    }
    const { email, password } = parsed.data;
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
        res.status(401).json({ error: "Invalid credentials" });
        return;
    }
    const valid = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!valid) {
        res.status(401).json({ error: "Invalid credentials" });
        return;
    }
    const payload = {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
    };
    const accessToken = (0, jwt_1.signAccessToken)(payload);
    const refreshToken = (0, jwt_1.signRefreshToken)(payload);
    const refreshHash = await bcryptjs_1.default.hash(refreshToken, 10);
    await prisma_1.prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: refreshHash, lastLoginAt: new Date() },
    });
    await (0, audit_1.logActivity)(payload, "LOGIN", "Auth", user.id, "Admin panel login");
    res.json({
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            lastLoginAt: new Date(),
        },
    });
});
router.post("/refresh", async (req, res) => {
    const token = req.body?.refreshToken;
    if (!token) {
        res.status(400).json({ error: "Refresh token required" });
        return;
    }
    try {
        const decoded = (0, jwt_1.verifyRefreshToken)(token);
        const user = await prisma_1.prisma.user.findUnique({
            where: { id: decoded.userId },
        });
        if (!user || !user.isActive || !user.refreshToken) {
            res.status(401).json({ error: "Session expired" });
            return;
        }
        const matches = await bcryptjs_1.default.compare(token, user.refreshToken);
        if (!matches) {
            res.status(401).json({ error: "Invalid refresh token" });
            return;
        }
        const payload = {
            userId: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        };
        const accessToken = (0, jwt_1.signAccessToken)(payload);
        const newRefreshToken = (0, jwt_1.signRefreshToken)(payload);
        const refreshHash = await bcryptjs_1.default.hash(newRefreshToken, 10);
        await prisma_1.prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: refreshHash },
        });
        res.json({ accessToken, refreshToken: newRefreshToken });
    }
    catch {
        res.status(401).json({ error: "Invalid or expired refresh token" });
    }
});
router.post("/logout", auth_1.requireAuth, async (req, res) => {
    if (req.user) {
        await prisma_1.prisma.user.update({
            where: { id: req.user.userId },
            data: { refreshToken: null },
        });
        await (0, audit_1.logActivity)(req.user, "LOGOUT", "Auth", req.user.userId, "Logged out");
    }
    res.json({ ok: true });
});
router.get("/me", auth_1.requireAuth, async (req, res) => {
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: req.user.userId },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            lastLoginAt: true,
            createdAt: true,
        },
    });
    if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
    }
    res.json(user);
});
router.put("/profile", auth_1.requireAuth, async (req, res) => {
    const schema = zod_1.z.object({
        name: zod_1.z.string().min(2).max(120).optional(),
        currentPassword: zod_1.z.string().optional(),
        newPassword: zod_1.z.string().min(6).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: "Invalid profile update payload" });
        return;
    }
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: req.user.userId },
    });
    if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
    }
    const data = {};
    if (parsed.data.name)
        data.name = parsed.data.name;
    if (parsed.data.newPassword) {
        if (!parsed.data.currentPassword) {
            res.status(400).json({ error: "Current password is required" });
            return;
        }
        const ok = await bcryptjs_1.default.compare(parsed.data.currentPassword, user.passwordHash);
        if (!ok) {
            res.status(400).json({ error: "Current password is incorrect" });
            return;
        }
        data.passwordHash = await bcryptjs_1.default.hash(parsed.data.newPassword, 12);
    }
    const updated = await prisma_1.prisma.user.update({
        where: { id: user.id },
        data,
        select: { id: true, name: true, email: true, role: true },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Profile", user.id, "Updated profile settings");
    res.json(updated);
});
exports.default = router;
