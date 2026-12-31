"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const client_1 = require("@prisma/client");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const audit_1 = require("../lib/audit");
const router = (0, express_1.Router)();
router.use(auth_1.requireAuth);
// --- Dashboard Overview & Analytics ---
router.get("/dashboard", async (_req, res) => {
    const [totalEnquiries, newEnquiries, totalConsultations, totalServices, totalProjects, totalIndustries, recentEnquiries, recentConsultations, allEnquiries, enquiryStatusGroups,] = await Promise.all([
        prisma_1.prisma.enquiry.count(),
        prisma_1.prisma.enquiry.count({ where: { status: client_1.LeadStatus.NEW } }),
        prisma_1.prisma.consultation.count(),
        prisma_1.prisma.service.count(),
        prisma_1.prisma.project.count(),
        prisma_1.prisma.industry.count(),
        prisma_1.prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
        prisma_1.prisma.consultation.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
        prisma_1.prisma.enquiry.findMany({ select: { createdAt: true } }),
        prisma_1.prisma.enquiry.groupBy({ by: ["status"], _count: { status: true } }),
    ]);
    // Build 6-month trend buckets
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const label = d.toLocaleString("en-US", { month: "short" });
        const count = allEnquiries.filter((e) => e.createdAt.getFullYear() === d.getFullYear() &&
            e.createdAt.getMonth() === d.getMonth()).length;
        months.push({ month: label, enquiries: count });
    }
    const statusBreakdown = Object.values(client_1.LeadStatus).map((status) => ({
        status,
        count: enquiryStatusGroups.find((g) => g.status === status)?._count.status ?? 0,
    }));
    res.json({
        kpis: {
            totalEnquiries,
            newEnquiries,
            totalConsultations,
            totalServices,
            totalProjects,
            totalIndustries,
        },
        recentEnquiries,
        recentConsultations,
        monthlyEnquiries: months,
        statusBreakdown,
    });
});
// --- Website Settings ---
router.get("/settings", async (_req, res) => {
    const data = await prisma_1.prisma.siteSetting.upsert({
        where: { id: "default" },
        update: {},
        create: { id: "default" },
    });
    res.json(data);
});
router.put("/settings", async (req, res) => {
    const { id: _id, updatedAt: _u, ...body } = req.body ?? {};
    const data = await prisma_1.prisma.siteSetting.upsert({
        where: { id: "default" },
        update: body,
        create: { id: "default", ...body },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "SiteSettings", "default", "Updated website settings");
    res.json(data);
});
// --- Hero Section ---
router.get("/hero", async (_req, res) => {
    const data = await prisma_1.prisma.heroSection.upsert({
        where: { id: "default" },
        update: {},
        create: { id: "default" },
    });
    res.json(data);
});
router.put("/hero", async (req, res) => {
    const { id: _id, updatedAt: _u, ...body } = req.body ?? {};
    const data = await prisma_1.prisma.heroSection.upsert({
        where: { id: "default" },
        update: body,
        create: { id: "default", ...body },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "HeroSection", "default", data.heading);
    res.json(data);
});
// --- About Section ---
router.get("/about", async (_req, res) => {
    const data = await prisma_1.prisma.aboutSection.upsert({
        where: { id: "default" },
        update: {},
        create: { id: "default" },
    });
    res.json(data);
});
router.put("/about", async (req, res) => {
    const { id: _id, updatedAt: _u, ...body } = req.body ?? {};
    const data = await prisma_1.prisma.aboutSection.upsert({
        where: { id: "default" },
        update: body,
        create: { id: "default", ...body },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "AboutSection", "default", data.heading);
    res.json(data);
});
// --- Why Choose Us Section ---
router.get("/why-choose", async (_req, res) => {
    const data = await prisma_1.prisma.whyChooseSection.upsert({
        where: { id: "default" },
        update: {},
        create: { id: "default" },
    });
    res.json(data);
});
router.put("/why-choose", async (req, res) => {
    const { id: _id, updatedAt: _u, ...body } = req.body ?? {};
    const data = await prisma_1.prisma.whyChooseSection.upsert({
        where: { id: "default" },
        update: body,
        create: { id: "default", ...body },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "WhyChooseSection", "default", data.heading);
    res.json(data);
});
// --- Services CRUD ---
router.get("/services", async (_req, res) => {
    res.json(await prisma_1.prisma.service.findMany({ orderBy: { order: "asc" } }));
});
router.post("/services", async (req, res) => {
    const { title, description, image, icon, highlights, deliverables, order, isActive } = req.body;
    const slug = req.body.slug ||
        String(title || "service")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "") +
            "-" +
            Date.now().toString().slice(-4);
    const created = await prisma_1.prisma.service.create({
        data: {
            slug,
            title,
            description,
            image: image || "/images/service-assessment.jpg",
            icon: icon || "Wrench",
            highlights: Array.isArray(highlights) ? highlights : [],
            deliverables: Array.isArray(deliverables) ? deliverables : [],
            order: Number(order ?? 0),
            isActive: isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Service", created.id, created.title);
    res.status(201).json(created);
});
router.put("/services/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.service.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Service", updated.id, updated.title);
    res.json(updated);
});
router.delete("/services/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.service.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Service", deleted.id, deleted.title);
    res.json({ ok: true });
});
// --- Industries CRUD ---
router.get("/industries", async (_req, res) => {
    res.json(await prisma_1.prisma.industry.findMany({ orderBy: { order: "asc" } }));
});
router.post("/industries", async (req, res) => {
    const created = await prisma_1.prisma.industry.create({
        data: {
            title: req.body.title,
            description: req.body.description,
            icon: req.body.icon || "Factory",
            image: req.body.image || null,
            order: Number(req.body.order ?? 0),
            isActive: req.body.isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Industry", created.id, created.title);
    res.status(201).json(created);
});
router.put("/industries/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.industry.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Industry", updated.id, updated.title);
    res.json(updated);
});
router.delete("/industries/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.industry.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Industry", deleted.id, deleted.title);
    res.json({ ok: true });
});
// --- Projects CRUD ---
router.get("/projects", async (_req, res) => {
    res.json(await prisma_1.prisma.project.findMany({ orderBy: { order: "asc" } }));
});
router.post("/projects", async (req, res) => {
    const created = await prisma_1.prisma.project.create({
        data: {
            title: req.body.title,
            location: req.body.location,
            category: req.body.category,
            clientName: req.body.clientName || null,
            capacity: req.body.capacity || "Custom Capacity",
            description: req.body.description,
            image: req.body.image || "/images/project-process-cooling.jpg",
            gallery: Array.isArray(req.body.gallery) ? req.body.gallery : [],
            outcomes: Array.isArray(req.body.outcomes) ? req.body.outcomes : [],
            completionDate: req.body.completionDate ? new Date(req.body.completionDate) : null,
            isFeatured: Boolean(req.body.isFeatured),
            isPublished: req.body.isPublished !== false,
            order: Number(req.body.order ?? 0),
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Project", created.id, created.title);
    res.status(201).json(created);
});
router.put("/projects/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.project.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
            ...(body.completionDate !== undefined
                ? { completionDate: body.completionDate ? new Date(body.completionDate) : null }
                : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Project", updated.id, updated.title);
    res.json(updated);
});
router.delete("/projects/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.project.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Project", deleted.id, deleted.title);
    res.json({ ok: true });
});
// --- Statistics CRUD ---
router.get("/stats", async (_req, res) => {
    res.json(await prisma_1.prisma.stat.findMany({ orderBy: { order: "asc" } }));
});
router.post("/stats", async (req, res) => {
    const created = await prisma_1.prisma.stat.create({
        data: {
            value: req.body.value,
            label: req.body.label,
            sublabel: req.body.sublabel || null,
            icon: req.body.icon || "Award",
            order: Number(req.body.order ?? 0),
            isActive: req.body.isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Stat", created.id, created.label);
    res.status(201).json(created);
});
router.put("/stats/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.stat.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Stat", updated.id, updated.label);
    res.json(updated);
});
router.delete("/stats/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.stat.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Stat", deleted.id, deleted.label);
    res.json({ ok: true });
});
// --- Benefits CRUD ---
router.get("/benefits", async (_req, res) => {
    res.json(await prisma_1.prisma.benefit.findMany({ orderBy: { order: "asc" } }));
});
router.post("/benefits", async (req, res) => {
    const created = await prisma_1.prisma.benefit.create({
        data: {
            title: req.body.title,
            description: req.body.description,
            icon: req.body.icon || "Zap",
            order: Number(req.body.order ?? 0),
            isActive: req.body.isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Benefit", created.id, created.title);
    res.status(201).json(created);
});
router.put("/benefits/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.benefit.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Benefit", updated.id, updated.title);
    res.json(updated);
});
router.delete("/benefits/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.benefit.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Benefit", deleted.id, deleted.title);
    res.json({ ok: true });
});
// --- Testimonials CRUD ---
router.get("/testimonials", async (_req, res) => {
    res.json(await prisma_1.prisma.testimonial.findMany({ orderBy: { order: "asc" } }));
});
router.post("/testimonials", async (req, res) => {
    const created = await prisma_1.prisma.testimonial.create({
        data: {
            name: req.body.name,
            role: req.body.role,
            company: req.body.company,
            quote: req.body.quote,
            rating: Number(req.body.rating ?? 5),
            order: Number(req.body.order ?? 0),
            isActive: req.body.isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Testimonial", created.id, created.name);
    res.status(201).json(created);
});
router.put("/testimonials/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.testimonial.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.rating !== undefined ? { rating: Number(body.rating) } : {}),
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Testimonial", updated.id, updated.name);
    res.json(updated);
});
router.delete("/testimonials/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.testimonial.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Testimonial", deleted.id, deleted.name);
    res.json({ ok: true });
});
// --- Enquiries Management ---
router.get("/enquiries", async (req, res) => {
    const q = String(req.query.q || "").trim();
    const status = String(req.query.status || "").trim();
    const items = await prisma_1.prisma.enquiry.findMany({
        where: {
            ...(status && status !== "ALL" ? { status: status } : {}),
            ...(q
                ? {
                    OR: [
                        { name: { contains: q, mode: "insensitive" } },
                        { company: { contains: q, mode: "insensitive" } },
                        { email: { contains: q, mode: "insensitive" } },
                        { service: { contains: q, mode: "insensitive" } },
                    ],
                }
                : {}),
        },
        orderBy: { createdAt: "desc" },
    });
    res.json(items);
});
router.put("/enquiries/:id", async (req, res) => {
    const { status, assignedTo, internalNotes } = req.body ?? {};
    const updated = await prisma_1.prisma.enquiry.update({
        where: { id: String(req.params.id) },
        data: {
            ...(status ? { status: status } : {}),
            ...(assignedTo !== undefined ? { assignedTo } : {}),
            ...(internalNotes !== undefined ? { internalNotes } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Enquiry", updated.id, `Status: ${updated.status}`);
    res.json(updated);
});
router.delete("/enquiries/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.enquiry.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Enquiry", deleted.id, deleted.email);
    res.json({ ok: true });
});
// --- Consultations Management ---
router.get("/consultations", async (req, res) => {
    const q = String(req.query.q || "").trim();
    const status = String(req.query.status || "").trim();
    const items = await prisma_1.prisma.consultation.findMany({
        where: {
            ...(status && status !== "ALL" ? { status: status } : {}),
            ...(q
                ? {
                    OR: [
                        { name: { contains: q, mode: "insensitive" } },
                        { company: { contains: q, mode: "insensitive" } },
                        { email: { contains: q, mode: "insensitive" } },
                        { service: { contains: q, mode: "insensitive" } },
                    ],
                }
                : {}),
        },
        orderBy: { createdAt: "desc" },
    });
    res.json(items);
});
router.put("/consultations/:id", async (req, res) => {
    const { status, assignedTo, internalNotes } = req.body ?? {};
    const updated = await prisma_1.prisma.consultation.update({
        where: { id: String(req.params.id) },
        data: {
            ...(status ? { status: status } : {}),
            ...(assignedTo !== undefined ? { assignedTo } : {}),
            ...(internalNotes !== undefined ? { internalNotes } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Consultation", updated.id, `Status: ${updated.status}`);
    res.json(updated);
});
router.delete("/consultations/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.consultation.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Consultation", deleted.id, deleted.email);
    res.json({ ok: true });
});
// --- SEO Pages CRUD ---
router.get("/seo", async (_req, res) => {
    res.json(await prisma_1.prisma.seoPage.findMany({ orderBy: { pageSlug: "asc" } }));
});
router.post("/seo", async (req, res) => {
    const created = await prisma_1.prisma.seoPage.upsert({
        where: { pageSlug: req.body.pageSlug },
        update: req.body,
        create: req.body,
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "SEO", created.id, created.pageSlug);
    res.json(created);
});
// --- Navigation Items CRUD ---
router.get("/navigation", async (_req, res) => {
    res.json(await prisma_1.prisma.navItem.findMany({ orderBy: [{ location: "asc" }, { order: "asc" }] }));
});
router.post("/navigation", async (req, res) => {
    const created = await prisma_1.prisma.navItem.create({
        data: {
            label: req.body.label,
            href: req.body.href,
            location: (req.body.location || "HEADER"),
            order: Number(req.body.order ?? 0),
            isActive: req.body.isActive !== false,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "Navigation", created.id, created.label);
    res.status(201).json(created);
});
router.put("/navigation/:id", async (req, res) => {
    const { id: _id, createdAt: _c, updatedAt: _u, ...body } = req.body ?? {};
    const updated = await prisma_1.prisma.navItem.update({
        where: { id: String(req.params.id) },
        data: {
            ...body,
            ...(body.order !== undefined ? { order: Number(body.order) } : {}),
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "Navigation", updated.id, updated.label);
    res.json(updated);
});
router.delete("/navigation/:id", async (req, res) => {
    const deleted = await prisma_1.prisma.navItem.delete({ where: { id: String(req.params.id) } });
    await (0, audit_1.logActivity)(req.user, "DELETE", "Navigation", deleted.id, deleted.label);
    res.json({ ok: true });
});
// --- User Management (ADMIN only) ---
router.get("/users", (0, auth_1.requireRole)(client_1.UserRole.ADMIN), async (_req, res) => {
    const users = await prisma_1.prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            lastLoginAt: true,
            createdAt: true,
        },
        orderBy: { createdAt: "desc" },
    });
    res.json(users);
});
router.post("/users", (0, auth_1.requireRole)(client_1.UserRole.ADMIN), async (req, res) => {
    const { name, email, password, role } = req.body ?? {};
    if (!name || !email || !password) {
        res.status(400).json({ error: "Name, email, and password are required" });
        return;
    }
    const passwordHash = await bcryptjs_1.default.hash(String(password), 12);
    const created = await prisma_1.prisma.user.create({
        data: {
            name: String(name),
            email: String(email).toLowerCase(),
            passwordHash,
            role: (role === "ADMIN" ? client_1.UserRole.ADMIN : client_1.UserRole.EDITOR),
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
        },
    });
    await (0, audit_1.logActivity)(req.user, "CREATE", "User", created.id, created.email);
    res.status(201).json(created);
});
router.put("/users/:id", (0, auth_1.requireRole)(client_1.UserRole.ADMIN), async (req, res) => {
    const { name, role, isActive, password } = req.body ?? {};
    const data = {};
    if (name !== undefined)
        data.name = String(name);
    if (role === "ADMIN" || role === "EDITOR")
        data.role = role;
    if (isActive !== undefined)
        data.isActive = Boolean(isActive);
    if (password)
        data.passwordHash = await bcryptjs_1.default.hash(String(password), 12);
    const updated = await prisma_1.prisma.user.update({
        where: { id: String(req.params.id) },
        data,
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
        },
    });
    await (0, audit_1.logActivity)(req.user, "UPDATE", "User", updated.id, updated.email);
    res.json(updated);
});
// --- Activity Logs ---
router.get("/logs", async (_req, res) => {
    const logs = await prisma_1.prisma.activityLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 100,
    });
    res.json(logs);
});
exports.default = router;
