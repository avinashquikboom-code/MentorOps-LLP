"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const audit_1 = require("../lib/audit");
const router = (0, express_1.Router)();
const uploadsDir = path_1.default.join(process.cwd(), "uploads");
if (!fs_1.default.existsSync(uploadsDir)) {
    fs_1.default.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
        const ext = path_1.default.extname(file.originalname).toLowerCase();
        const base = path_1.default
            .basename(file.originalname, ext)
            .replace(/[^a-zA-Z0-9-_]/g, "-")
            .slice(0, 40);
        cb(null, `${Date.now()}-${base}${ext}`);
    },
});
const upload = (0, multer_1.default)({
    storage,
    limits: { fileSize: 8 * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            cb(new Error("Only image files are allowed"));
            return;
        }
        cb(null, true);
    },
});
router.use(auth_1.requireAuth);
router.get("/", async (req, res) => {
    const q = String(req.query.q || "").trim();
    const category = String(req.query.category || "").trim();
    const items = await prisma_1.prisma.mediaAsset.findMany({
        where: {
            ...(category && category !== "all" ? { category } : {}),
            ...(q
                ? {
                    OR: [
                        { originalName: { contains: q, mode: "insensitive" } },
                        { altText: { contains: q, mode: "insensitive" } },
                        { category: { contains: q, mode: "insensitive" } },
                    ],
                }
                : {}),
        },
        orderBy: { createdAt: "desc" },
    });
    res.json(items);
});
router.post("/upload", upload.single("file"), async (req, res) => {
    if (!req.file) {
        res.status(400).json({ error: "No image file provided" });
        return;
    }
    const baseUrl = process.env.BACKEND_PUBLIC_URL || `http://localhost:${process.env.PORT || 5001}`;
    const url = `${baseUrl}/uploads/${req.file.filename}`;
    const category = String(req.body?.category || "general");
    const altText = String(req.body?.altText || req.file.originalname);
    const asset = await prisma_1.prisma.mediaAsset.create({
        data: {
            filename: req.file.filename,
            originalName: req.file.originalname,
            url,
            category,
            mimeType: req.file.mimetype,
            size: req.file.size,
            altText,
            uploadedById: req.user?.userId ?? null,
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPLOAD", "Media", asset.id, asset.originalName);
    res.status(201).json(asset);
});
router.delete("/:id", async (req, res) => {
    const asset = await prisma_1.prisma.mediaAsset.findUnique({
        where: { id: String(req.params.id) },
    });
    if (!asset) {
        res.status(404).json({ error: "Media asset not found" });
        return;
    }
    // Delete physical file if stored in local uploads/
    if (asset.url.includes("/uploads/")) {
        const filePath = path_1.default.join(uploadsDir, asset.filename);
        if (fs_1.default.existsSync(filePath)) {
            fs_1.default.unlinkSync(filePath);
        }
    }
    await prisma_1.prisma.mediaAsset.delete({ where: { id: asset.id } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Media", asset.id, asset.originalName);
    res.json({ ok: true });
});
exports.default = router;
