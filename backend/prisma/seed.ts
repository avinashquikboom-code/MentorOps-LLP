import { PrismaClient, UserRole, NavLocation, LeadStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding MentorOps LLP database...");

  // 1. Default Admin & Editor users
  const adminPassword = await bcrypt.hash("Admin@123", 12);
  const editorPassword = await bcrypt.hash("Editor@123", 12);

  await prisma.user.upsert({
    where: { email: "admin@mentorops.in" },
    update: {},
    create: {
      name: "System Administrator",
      email: "admin@mentorops.in",
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: "editor@mentorops.in" },
    update: {},
    create: {
      name: "Content Editor",
      email: "editor@mentorops.in",
      passwordHash: editorPassword,
      role: UserRole.EDITOR,
      isActive: true,
    },
  });

  // 2. Site Settings
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: "MentorOps LLP",
      logoUrl: "/images/mentorops-logo.png",
      tagline: "Engineering Performance Beyond Temperature Control.",
      footerDesc:
        "Specialized industrial HVAC and process cooling engineering partner delivering end-to-end reliability from design through long-term plant operations.",
      location: "Vadodara, Gujarat, India",
      phone: "+91 98795 43210",
      email: "info@mentorops.in",
      supportHours: "Mon–Sat Engineering Desk · 24/7 Emergency Plant Support",
      topBarTags: [
        "Industrial HVAC",
        "Process Cooling",
        "Utilities",
        "End-to-End Support",
      ],
      linkedinUrl: "https://www.linkedin.com",
      youtubeUrl: "https://www.youtube.com",
      copyrightText: "© 2026 MentorOps LLP. All Rights Reserved.",
      privacyPolicy:
        "MentorOps LLP respects your privacy. Contact and consultation details submitted on this website are used strictly by our engineering team to respond to your facility requirements.",
      termsConditions:
        "All technical specifications, project estimates, and proposals are subject to formal site assessment, engineering validation, and executed service agreements.",
    },
  });

  // 3. Hero Section
  await prisma.heroSection.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      badgeText: "Industrial HVAC & Process Cooling Specialists",
      heading: "Engineering Performance Beyond",
      highlightText: "Temperature Control.",
      description:
        "End-to-end industrial HVAC solutions — from project planning to long-term plant performance — with engineering expertise, reliable execution and continuous support.",
      backgroundImage: "/images/hero-hvac.jpg",
      primaryCtaText: "Get Consultation",
      primaryCtaLink: "#contact",
      secondaryCtaText: "Watch Our Capabilities",
      isEnabled: true,
    },
  });

  // 4. About Section
  await prisma.aboutSection.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
    },
  });

  // 5. Why Choose Us Section
  await prisma.whyChooseSection.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
    },
  });

  // 6. Stats
  const statsCount = await prisma.stat.count();
  if (statsCount === 0) {
    await prisma.stat.createMany({
      data: [
        { value: "50+", label: "Projects Delivered", icon: "Award", order: 1 },
        { value: "25+", label: "Industry Experts", icon: "Users", order: 2 },
        { value: "24/7", label: "Technical Support", icon: "Headphones", order: 3 },
        {
          value: "100%",
          label: "Lifecycle Commitment",
          sublabel: "(Design to Operations)",
          icon: "RefreshCw",
          order: 4,
        },
      ],
    });
  }

  // 7. Services (6 core)
  const services = [
    {
      slug: "assessment",
      title: "Assessment",
      description:
        "Evaluate your plant, processes and cooling requirements for the right solution.",
      image: "/images/service-assessment.jpg",
      icon: "ClipboardCheck",
      highlights: [
        "Thermal load profiling & energy baseline audits",
        "Chiller, pump & cooling tower efficiency diagnostics",
        "Airflow balancing and cleanroom pressure mapping",
      ],
      deliverables: [
        "Detailed Heat Load Report",
        "ROI & Energy Savings Roadmap",
        "System Upgrade Recommendations",
      ],
      order: 1,
    },
    {
      slug: "engineering",
      title: "Engineering",
      description:
        "Design efficient, reliable and future-ready HVAC and utility systems.",
      image: "/images/service-engineering.jpg",
      icon: "Compass",
      highlights: [
        "Process cooling & chilled-water plant architecture",
        "3D BIM coordination, ducting & piping schematics",
        "ASHRAE, ISHRAE & GMP-compliant engineering specs",
      ],
      deliverables: [
        "P&IDs & Hydraulic Calculations",
        "Equipment Sizing & Tender Specs",
        "BIM / AutoCAD Shop Drawings",
      ],
      order: 2,
    },
    {
      slug: "monitoring",
      title: "Detection & Monitoring",
      description:
        "Real-time system monitoring, performance tracking and early fault detection.",
      image: "/images/service-monitoring.jpg",
      icon: "Activity",
      highlights: [
        "BMS / SCADA telemetry integration for chillers & AHUs",
        "Automated anomaly alerts and predictive vibration checks",
        "Live kW/TR efficiency benchmarking dashboards",
      ],
      deliverables: [
        "24/7 Telemetry Dashboard",
        "Fault Detection & Alert Workflows",
        "Monthly Energy Performance Reports",
      ],
      order: 3,
    },
    {
      slug: "installation",
      title: "Installation",
      description:
        "Precision installation with industry best practices and safety standards.",
      image: "/images/service-installation.jpg",
      icon: "Wrench",
      highlights: [
        "Turnkey chiller, cooling tower & AHU rigging",
        "SS/MS chilled-water piping & thermal insulation",
        "Strict EHS compliance and milestone supervision",
      ],
      deliverables: [
        "Zero-Incident Site Execution",
        "Quality Checklists & Weld Logs",
        "As-Built Mechanical Documentation",
      ],
      order: 4,
    },
    {
      slug: "testing",
      title: "Testing",
      description:
        "Comprehensive testing and commissioning for optimal performance.",
      image: "/images/service-testing.jpg",
      icon: "Gauge",
      highlights: [
        "Hydrostatic pressure testing & flushing protocols",
        "TAB (Testing, Adjusting & Balancing) for air and water",
        "Full-load simulation & cleanroom validation support",
      ],
      deliverables: [
        "TAB & Commissioning Dossiers",
        "DQ / IQ / OQ Documentation",
        "Performance Guarantee Sign-off",
      ],
      order: 5,
    },
    {
      slug: "operations",
      title: "Operations",
      description:
        "Reliable day-to-day operations, maintenance and performance optimization.",
      image: "/images/service-operations.jpg",
      icon: "Settings",
      highlights: [
        "Comprehensive & non-comprehensive AMC contracts",
        "Skilled on-site O&M engineers and rapid spare support",
        "Continuous COP tuning and water treatment oversight",
      ],
      deliverables: [
        "24/7 SLA-Backed Response",
        "Preventive Maintenance Schedules",
        "Annual Efficiency Optimization Audits",
      ],
      order: 6,
    },
  ];

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: s,
    });
  }

  // 8. Benefits
  if ((await prisma.benefit.count()) === 0) {
    await prisma.benefit.createMany({
      data: [
        {
          title: "Lower Operating Costs",
          description: "Reduce energy consumption and improve efficiency.",
          icon: "TrendingDown",
          order: 1,
        },
        {
          title: "Higher Productivity",
          description: "Maintain stable, comfortable and safe working conditions.",
          icon: "Zap",
          order: 2,
        },
        {
          title: "Equipment Reliability",
          description: "Extend equipment life and minimize downtime.",
          icon: "ShieldCheck",
          order: 3,
        },
        {
          title: "Sustainable Operations",
          description: "Meet compliance goals and reduce environmental impact.",
          icon: "Leaf",
          order: 4,
        },
      ],
    });
  }

  // 9. Industries
  if ((await prisma.industry.count()) === 0) {
    await prisma.industry.createMany({
      data: [
        {
          title: "Manufacturing & Process Plants",
          description:
            "Robust process cooling, ventilation, and utility loops built for continuous 24/7 production floors.",
          icon: "Factory",
          order: 1,
        },
        {
          title: "Pharmaceutical & Life Sciences",
          description:
            "GMP-compliant cleanrooms, precision humidity control, and validated HEPA air handling systems.",
          icon: "FlaskConical",
          order: 2,
        },
        {
          title: "Food & Beverage Processing",
          description:
            "Hygienic stainless-steel cooling, glycol chilling, and cold-chain thermal stability systems.",
          icon: "UtensilsCrossed",
          order: 3,
        },
        {
          title: "Electronics & Semiconductor",
          description:
            "Ultra-stable temperature, particulate control, and high-reliability process exhaust engineering.",
          icon: "Cpu",
          order: 4,
        },
        {
          title: "Automotive & Ancillary",
          description:
            "Paint shop air conditioning, spot cooling, and energy-optimized utility plant retrofits.",
          icon: "Car",
          order: 5,
        },
        {
          title: "Commercial & Large Facilities",
          description:
            "High-efficiency central chiller plants and smart BMS automation for large-scale campuses.",
          icon: "Building2",
          order: 6,
        },
      ],
    });
  }

  // 10. Projects
  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "Process Cooling System",
          location: "Manufacturing Plant, Gujarat",
          category: "Process Cooling",
          clientName: "Confidential Manufacturing Partner",
          capacity: "1,200 TR Chilled Water Plant",
          description:
            "Design, supply, installation, and commissioning of a redundant high-efficiency process cooling plant supporting continuous extrusion and molding lines.",
          image: "/images/project-process-cooling.jpg",
          gallery: ["/images/project-process-cooling.jpg", "/images/service-steel.jpg"],
          outcomes: [
            "22% reduction in specific power consumption (kW/TR)",
            "Zero unplanned thermal shutdowns over 18 months",
            "Automated VFD pumping & cooling tower sequencing",
          ],
          completionDate: new Date("2025-11-15"),
          isFeatured: true,
          isPublished: true,
          order: 1,
        },
        {
          title: "Industrial HVAC Upgrade",
          location: "Pharmaceutical Facility, Gujarat",
          category: "Cleanroom HVAC",
          clientName: "Life Sciences Formulation Unit",
          capacity: "450 TR GMP Cleanroom System",
          description:
            "Complete modernization of air handling units, chilled-water headers, and BMS differential pressure controls for an active pharmaceutical formulation unit.",
          image: "/images/project-pharma-hvac.jpg",
          gallery: ["/images/project-pharma-hvac.jpg"],
          outcomes: [
            "Achieved ISO Class 7 & 8 compliance on first audit",
            "18% annual energy savings via EC fan & heat-recovery upgrades",
            "Executed with zero disruption to adjacent production blocks",
          ],
          completionDate: new Date("2026-02-20"),
          isFeatured: true,
          isPublished: true,
          order: 2,
        },
        {
          title: "Utility Cooling Solution",
          location: "Food Processing Unit, Gujarat",
          category: "Utilities",
          clientName: "Premier Food Processing Corp",
          capacity: "800 TR Glycol & Utility Loop",
          description:
            "End-to-end engineering and turnkey execution of a food-grade stainless steel glycol chilling loop with real-time temperature telemetry and redundancy.",
          image: "/images/project-food-cooling.jpg",
          gallery: ["/images/project-food-cooling.jpg"],
          outcomes: [
            "Maintained ±0.5°C process water stability at peak load",
            "Reduced water makeup loss by 15% through closed-loop optimization",
            "Full 24/7 preventive O&M support contract active",
          ],
          completionDate: new Date("2026-06-10"),
          isFeatured: true,
          isPublished: true,
          order: 3,
        },
        {
          title: "Central Chiller Plant Retrofit",
          location: "Automotive Facility, Halol, Gujarat",
          category: "Retrofits",
          clientName: "Halol Automotive Ancillary",
          capacity: "950 TR Variable Primary Flow",
          description:
            "Replacement of aging constant-speed chillers with magnetic-bearing variable speed units and smart header balancing across assembly bays.",
          image: "/images/service-steel.jpg",
          gallery: ["/images/service-steel.jpg"],
          outcomes: [
            "27% lower peak summer electricity demand",
            "Payback period achieved in 2.4 years",
            "Integrated live SCADA fault alerting",
          ],
          completionDate: new Date("2026-09-01"),
          isFeatured: false,
          isPublished: true,
          order: 4,
        },
      ],
    });
  }

  // 11. Testimonials
  if ((await prisma.testimonial.count()) === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          name: "Rajesh Mehta",
          role: "Plant Head",
          company: "Gujarat Precision Polymers",
          quote:
            "MentorOps engineered and commissioned our 1,200 TR cooling loop ahead of schedule. Power consumption dropped noticeably from month one.",
          rating: 5,
          order: 1,
        },
        {
          name: "Dr. Priya Shah",
          role: "VP Operations",
          company: "Baroda Life Sciences",
          quote:
            "Their cleanroom HVAC upgrade passed GMP validation cleanly with zero interruption to our active production lines.",
          rating: 5,
          order: 2,
        },
      ],
    });
  }

  // 12. SEO Pages
  await prisma.seoPage.upsert({
    where: { pageSlug: "/" },
    update: {},
    create: {
      pageSlug: "/",
      pageName: "Home Page",
      metaTitle: "MentorOps LLP | Industrial HVAC Engineering & Process Cooling Solutions",
      metaDescription:
        "End-to-end industrial HVAC engineering solutions from Vadodara, Gujarat — assessment, design, monitoring, installation, testing, and lifecycle operations.",
      keywords:
        "Industrial HVAC, Process Cooling, Chiller Plant Engineering, HVAC Vadodara Gujarat, MentorOps LLP",
      ogImage: "/images/hero-hvac.jpg",
      canonicalUrl: "https://mentorops.in/",
      robotsIndex: true,
    },
  });

  // 13. Navigation Items
  if ((await prisma.navItem.count()) === 0) {
    await prisma.navItem.createMany({
      data: [
        { label: "Home", href: "#home", location: NavLocation.HEADER, order: 1 },
        { label: "About Us", href: "#why-efficient", location: NavLocation.HEADER, order: 2 },
        { label: "Industries", href: "#industries", location: NavLocation.HEADER, order: 3 },
        { label: "Projects", href: "#projects", location: NavLocation.HEADER, order: 4 },
        { label: "Contact Us", href: "#contact", location: NavLocation.HEADER, order: 5 },
        { label: "Home", href: "#home", location: NavLocation.FOOTER_QUICK, order: 1 },
        { label: "About Us", href: "#why-efficient", location: NavLocation.FOOTER_QUICK, order: 2 },
        { label: "Services", href: "#services", location: NavLocation.FOOTER_QUICK, order: 3 },
        { label: "Industries", href: "#industries", location: NavLocation.FOOTER_QUICK, order: 4 },
        { label: "Projects", href: "#projects", location: NavLocation.FOOTER_QUICK, order: 5 },
        { label: "Contact Us", href: "#contact", location: NavLocation.FOOTER_QUICK, order: 6 },
      ],
    });
  }

  // 14. Seed existing public images in Media Library
  if ((await prisma.mediaAsset.count()) === 0) {
    const existingImages = [
      { file: "mentorops-logo.png", cat: "branding", mime: "image/png" },
      { file: "hero-hvac.jpg", cat: "hero", mime: "image/jpeg" },
      { file: "cooling-tower.jpg", cat: "sections", mime: "image/jpeg" },
      { file: "service-assessment.jpg", cat: "services", mime: "image/jpeg" },
      { file: "service-engineering.jpg", cat: "services", mime: "image/jpeg" },
      { file: "service-monitoring.jpg", cat: "services", mime: "image/jpeg" },
      { file: "service-installation.jpg", cat: "services", mime: "image/jpeg" },
      { file: "service-testing.jpg", cat: "services", mime: "image/jpeg" },
      { file: "service-operations.jpg", cat: "services", mime: "image/jpeg" },
      { file: "project-process-cooling.jpg", cat: "projects", mime: "image/jpeg" },
      { file: "project-pharma-hvac.jpg", cat: "projects", mime: "image/jpeg" },
      { file: "project-food-cooling.jpg", cat: "projects", mime: "image/jpeg" },
    ];
    await prisma.mediaAsset.createMany({
      data: existingImages.map((img) => ({
        filename: img.file,
        originalName: img.file,
        url: `/images/${img.file}`,
        category: img.cat,
        mimeType: img.mime,
        size: 180000,
        altText: img.file.replace(/\.[^.]+$/, "").replace(/-/g, " "),
      })),
    });
  }

  // 15. Sample Enquiries & Consultations so Dashboard charts have rich live DB rows immediately
  if ((await prisma.enquiry.count()) === 0) {
    const now = new Date();
    const monthsAgo = (m: number) =>
      new Date(now.getFullYear(), now.getMonth() - m, 12);

    await prisma.enquiry.createMany({
      data: [
        {
          name: "Anand Desai",
          company: "Narmada Chemicals",
          email: "anand@narmadachem.in",
          phone: "+91 98250 11223",
          service: "Process Cooling",
          message: "Looking for 600 TR chiller capacity expansion in Ankleshwar plant.",
          status: LeadStatus.NEW,
          createdAt: now,
        },
        {
          name: "Neha Kulkarni",
          company: "Aegis Pharma",
          email: "neha@aegispharma.com",
          phone: "+91 98790 44556",
          service: "Engineering",
          message: "Need GMP cleanroom HVAC audit for Block C formulation line.",
          status: LeadStatus.IN_PROGRESS,
          assignedTo: "System Administrator",
          createdAt: monthsAgo(1),
        },
        {
          name: "Vikram Patel",
          company: "Kaira Foods Pvt Ltd",
          email: "vikram@kairafoods.in",
          phone: "+91 99040 77889",
          service: "Operations",
          message: "Interested in annual AMC contract for two utility chillers.",
          status: LeadStatus.CONVERTED,
          assignedTo: "Content Editor",
          createdAt: monthsAgo(2),
        },
        {
          name: "Suresh Nair",
          company: "West Coast Auto",
          email: "suresh@westcoastauto.in",
          phone: "+91 98980 22334",
          service: "Assessment",
          message: "Energy audit inquiry for paint shop air handling plant.",
          status: LeadStatus.CONTACTED,
          createdAt: monthsAgo(3),
        },
      ],
    });
  }

  if ((await prisma.consultation.count()) === 0) {
    await prisma.consultation.createMany({
      data: [
        {
          name: "Kiran Joshi",
          company: "Surya Polymers",
          email: "kiran@suryapolymers.in",
          phone: "+91 98240 55667",
          service: "Full Turnkey HVAC Solution",
          notes: "Requesting site visit at Savli GIDC next Tuesday.",
          status: LeadStatus.NEW,
        },
        {
          name: "Meera Trivedi",
          company: "Orbital Electronics",
          email: "meera@orbitalelec.in",
          phone: "+91 98795 99881",
          service: "Detection & Monitoring",
          notes: "Want BMS telemetry retrofit quote for existing AHUs.",
          status: LeadStatus.CONTACTED,
          assignedTo: "System Administrator",
        },
      ],
    });
  }

  console.log("Seed completed successfully!");
  console.log("Admin login:  admin@mentorops.in / Admin@123");
  console.log("Editor login: editor@mentorops.in / Editor@123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
