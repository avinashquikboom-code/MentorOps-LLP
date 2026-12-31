import { Router } from "express";
import { z } from "zod";
import { NavLocation } from "@prisma/client";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/site", async (_req, res) => {
  const [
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
  ] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { id: "default" } }),
    prisma.heroSection.findUnique({ where: { id: "default" } }),
    prisma.aboutSection.findUnique({ where: { id: "default" } }),
    prisma.stat.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
    prisma.service.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
    prisma.whyChooseSection.findUnique({ where: { id: "default" } }),
    prisma.benefit.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
    prisma.industry.findMany({ where: { isActive: true }, orderBy: { order: "asc" } }),
    prisma.project.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
    }),
    prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.seoPage.findUnique({ where: { pageSlug: "/" } }),
    prisma.navItem.findMany({
      where: { location: NavLocation.HEADER, isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.navItem.findMany({
      where: { location: NavLocation.FOOTER_QUICK, isActive: true },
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

const enquirySchema = z.object({
  name: z.string().min(2).max(120),
  company: z.string().max(150).optional().nullable(),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  service: z.string().min(2).max(120),
  message: z.string().min(5).max(3000),
});

router.post("/enquiries", async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check all required enquiry fields", details: parsed.error.flatten() });
    return;
  }

  const created = await prisma.enquiry.create({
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

const consultationSchema = z.object({
  name: z.string().min(2).max(120),
  company: z.string().max(150).optional().nullable(),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  service: z.string().min(2).max(120),
  preferredDate: z.string().max(60).optional().nullable(),
  notes: z.string().max(3000).optional().nullable(),
});

router.post("/consultations", async (req, res) => {
  const parsed = consultationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check all required consultation fields", details: parsed.error.flatten() });
    return;
  }

  const created = await prisma.consultation.create({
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

export default router;
