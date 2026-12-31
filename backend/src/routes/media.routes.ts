import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { prisma } from "../lib/prisma";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth";
import { logActivity } from "../lib/audit";

const router = Router();
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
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

router.use(requireAuth);

router.get("/", async (req, res) => {
  const q = String(req.query.q || "").trim();
  const category = String(req.query.category || "").trim();

  const items = await prisma.mediaAsset.findMany({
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

router.post(
  "/upload",
  upload.single("file"),
  async (req: AuthenticatedRequest, res) => {
    if (!req.file) {
      res.status(400).json({ error: "No image file provided" });
      return;
    }

    const baseUrl =
      process.env.BACKEND_PUBLIC_URL || `http://localhost:${process.env.PORT || 5001}`;
    const url = `${baseUrl}/uploads/${req.file.filename}`;
    const category = String(req.body?.category || "general");
    const altText = String(req.body?.altText || req.file.originalname);

    const asset = await prisma.mediaAsset.create({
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

    await logActivity(req.user!, "UPLOAD", "Media", asset.id, asset.originalName);
    res.status(201).json(asset);
  }
);

router.delete("/:id", async (req: AuthenticatedRequest, res) => {
  const asset = await prisma.mediaAsset.findUnique({
    where: { id: String(req.params.id) },
  });
  if (!asset) {
    res.status(404).json({ error: "Media asset not found" });
    return;
  }

  // Delete physical file if stored in local uploads/
  if (asset.url.includes("/uploads/")) {
    const filePath = path.join(uploadsDir, asset.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  await prisma.mediaAsset.delete({ where: { id: asset.id } });
  await logActivity(req.user!, "DELETE", "Media", asset.id, asset.originalName);
  res.json({ ok: true });
});

export default router;
