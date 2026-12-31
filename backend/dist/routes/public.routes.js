"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
router.get("/site", async (_req, res) => {
    const [settings, hero, about, stats, services, whyChoose, benefits, industries, projects, testimonials, seo, headerNav, footerNav,] = await Promise.all([
        prisma_1.prisma.siteSetting.findUnique({ where: { id: "default" } }),
        prisma_1.prisma.heroSection.findUnique({ where: { id: "default" } }),
        prisma_1.prisma.aboutSection.findUnique({ where: { id: "default" } }),
        prisma_1.prisma.stat.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
        prisma_1.prisma.service.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
        prisma_1.prisma.whyChooseSection.findUnique({ where: { id: "default" } }),
        prisma_1.prisma.benefit.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
        prisma_1.prisma.industry.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
        prisma_1.prisma.project.findMany({
            where: { isPublished: true },
            orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
        }),
        prisma_1.prisma.testimonial.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" },
        }),
        prisma_1.prisma.seoPage.findUnique({ where: { pageSlug: "/" } }),
        prisma_1.prisma.navItem.findMany({
            where: { location: client_1.NavLocation.HEADER, isActive: true },
            orderBy: { order: "asc" },
        }),
        prisma_1.prisma.navItem.findMany({
            where: { location: client_1.NavLocation.FOOTER_QUICK, isActive: true },
            orderBy: { order: "asc" },
        }),
    ]);
    res.json({
        settings,
        hero,
        about,
        stats,
        services,
        whyChoose,
        benefits,
        industries,
        projects,
        testimonials,
        seo,
        headerNav,
        footerNav,
    });
});
const enquirySchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    company: zod_1.z.string().max(150).optional().nullable(),
    email: zod_1.z.string().email(),
    phone: zod_1.z.string().min(7).max(30),
    service: zod_1.z.string().min(2).max(120),
    message: zod_1.z.string().min(5).max(3000),
});
router.post("/enquiries", async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: "Please check all required enquiry fields", details: parsed.error.flatten() });
        return;
    }
    const created = await prisma_1.prisma.enquiry.create({
        data: {
            name: parsed.data.name,
            company: parsed.data.company || null,
            email: parsed.data.email,
            phone: parsed.data.phone,
            service: parsed.data.service,
            message: parsed.data.message,
        },
    });
    res.status(201).json({ id: created.id, message: "Enquiry submitted successfully" });
});
const consultationSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    company: zod_1.z.string().max(150).optional().nullable(),
    email: zod_1.z.string().email(),
    phone: zod_1.z.string().min(7).max(30),
    service: zod_1.z.string().min(2).max(120),
    preferredDate: zod_1.z.string().max(60).optional().nullable(),
    notes: zod_1.z.string().max(3000).optional().nullable(),
});
router.post("/consultations", async (req, res) => {
    const parsed = consultationSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ error: "Please check all required consultation fields", details: parsed.error.flatten() });
        return;
    }
    const created = await prisma_1.prisma.consultation.create({
        data: {
            name: parsed.data.name,
            company: parsed.data.company || null,
            email: parsed.data.email,
            phone: parsed.data.phone,
            service: parsed.data.service,
            preferredDate: parsed.data.preferredDate || null,
            notes: parsed.data.notes || null,
        },
    });
    res.status(201).json({ id: created.id, message: "Consultation request submitted successfully" });
});
exports.default = router;
