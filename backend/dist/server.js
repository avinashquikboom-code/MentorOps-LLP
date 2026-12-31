"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const public_routes_1 = __importDefault(require("./routes/public.routes"));
const media_routes_1 = __importDefault(require("./routes/media.routes"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT || 5001);
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:3001,http://localhost:3005")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
app.use((0, cors_1.default)({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin) || /^http:\/\/localhost:\d+$/.test(origin)) {
            cb(null, true);
            return;
        }
        cb(null, true);
    },
    credentials: true,
}));
app.use(express_1.default.json({ limit: "5mb" }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads")));
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "mentorops-backend", timestamp: new Date().toISOString() });
});
app.use("/api/auth", auth_routes_1.default);
app.use("/api/public", public_routes_1.default);
app.use("/api/admin/media", media_routes_1.default);
app.use("/api/admin", admin_routes_1.default);
app.use((err, _req, res, _next) => {
    console.error("Unhandled backend error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
});
app.listen(PORT, () => {
    console.log(`MentorOps LLP API running on http://localhost:${PORT}`);
});
