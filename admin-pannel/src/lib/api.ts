import type {
  ActivityLogRecord,
  AdminUserRecord,
  BenefitRecord,
  ConsultationRecord,
  DashboardResponse,
  EnquiryRecord,
  HeroSectionData,
  IndustryRecord,
  LeadStatus,
  MediaRecord,
  NavRecord,
  ProjectRecord,
  SeoRecord,
  ServiceRecord,
  SiteSettings,
  StatRecord,
  TestimonialRecord,
  WhyChooseData,
  AboutSectionData,
} from "./admin-types";

export const API_BASE_URL = "";

const ACCESS_KEY = "mentorops_access_token";
const REFRESH_KEY = "mentorops_refresh_token";
const USER_KEY = "mentorops_admin_user";
const STORE_KEY = "mentorops_local_cms_store_v1";

export interface StoredAdminUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "EDITOR";
  lastLoginAt?: string;
}

interface LocalStore {
  settings: SiteSettings;
  hero: HeroSectionData;
  about: AboutSectionData;
  whyChoose: WhyChooseData;
  services: ServiceRecord[];
  industries: IndustryRecord[];
  projects: ProjectRecord[];
  stats: StatRecord[];
  benefits: BenefitRecord[];
  testimonials: TestimonialRecord[];
  enquiries: EnquiryRecord[];
  consultations: ConsultationRecord[];
  media: MediaRecord[];
  seo: SeoRecord;
  navigation: NavRecord[];
  users: AdminUserRecord[];
  logs: ActivityLogRecord[];
}

function getDefaultStore(): LocalStore {
  const now = new Date();
  const monthsAgo = (m: number) =>
    new Date(now.getFullYear(), now.getMonth() - m, 12).toISOString();

  return {
    settings: {
      id: "default",
      companyName: "MentorOps LLP",
      logoUrl: "/images/mentorops-logo.png",
      tagline: "Engineering Performance Beyond Temperature Control.",
      footerDesc:
        "Specialized industrial HVAC and process cooling engineering partner delivering end-to-end reliability from design through long-term plant operations.",
      location: "Vadodara, Gujarat | Pune, Maharashtra",
      phone: "+91 77200 80400",
      email: "sales@mentorops.in",
      supportHours: "Mon–Sat Engineering Desk · 24/7 Emergency Plant Support",
      topBarTags: [
        "Industrial HVAC",
        "Process Cooling",
        "Utilities",
        "End-to-End Support",
      ],
      linkedinUrl: "https://www.linkedin.com",
      youtubeUrl: "https://www.youtube.com",
      copyrightText: "© 2026 Mentor Ops LLP. All Rights Reserved.",
      privacyPolicy:
        "MentorOps LLP respects your privacy and handles all plant enquiry data strictly for engineering consultation purposes.",
      termsConditions:
        "All technical specifications and proposals shared through MentorOps LLP are subject to site assessment and formal contract.",
    },
    hero: {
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
    about: {
      id: "default",
      eyebrow: "About MentorOps LLP",
      heading: "Single-Source Industrial HVAC & Utility Engineering Partner",
      description:
        "Based in Vadodara, Gujarat, MentorOps LLP combines thermal engineering rigor, disciplined site execution, and lifecycle maintenance support.",
      mission:
        "Deliver reliable, energy-efficient HVAC and process cooling systems engineered for measurable plant performance.",
      vision:
        "Be India's most trusted lifecycle partner for sustainable industrial thermal infrastructure.",
      image: "/images/project-process-cooling.jpg",
      highlights: [
        "ASHRAE & GMP-aligned designs",
        "End-to-end turnkey execution",
        "24/7 SLA-backed plant support",
        "Energy-first optimization",
      ],
    },
    whyChoose: {
      id: "default",
      eyebrow: "Operational Impact",
      heading: "Why Efficient HVAC Matters?",
      description:
        "In energy-intensive industrial plants, thermal engineering directly shapes uptime, product quality, and long-term profitability.",
      image: "/images/cooling-tower.jpg",
      badgeTitle: "Engineering Standard",
      badgeSubtitle: "Energy-First Thermal Design",
    },
    stats: [
      { id: "st-1", value: "50+", label: "Projects Delivered", icon: "Award", order: 1, isActive: true },
      { id: "st-2", value: "25+", label: "Industry Experts", icon: "Users", order: 2, isActive: true },
      { id: "st-3", value: "24/7", label: "Technical Support", icon: "Headphones", order: 3, isActive: true },
      { id: "st-4", value: "100%", label: "Lifecycle Commitment", sublabel: "(Design to Operations)", icon: "RefreshCw", order: 4, isActive: true },
    ],
    services: [
      { id: "sv-1", slug: "assessment", title: "Assessment", description: "Evaluate your plant, processes and cooling requirements for the right solution.", image: "/images/service-assessment.jpg", icon: "ClipboardCheck", highlights: ["Thermal load profiling"], deliverables: ["Heat Load Report"], order: 1, isActive: true },
      { id: "sv-2", slug: "engineering", title: "Engineering", description: "Design efficient, reliable and future-ready HVAC and utility systems.", image: "/images/service-engineering.jpg", icon: "Compass", highlights: ["3D BIM coordination"], deliverables: ["P&IDs & Hydraulic Calculations"], order: 2, isActive: true },
      { id: "sv-3", slug: "monitoring", title: "Detection & Monitoring", description: "Real-time system monitoring, performance tracking and early fault detection.", image: "/images/service-monitoring.jpg", icon: "Activity", highlights: ["BMS / SCADA telemetry"], deliverables: ["24/7 Telemetry Dashboard"], order: 3, isActive: true },
      { id: "sv-4", slug: "installation", title: "Installation", description: "Precision installation with industry best practices and safety standards.", image: "/images/service-installation.jpg", icon: "Wrench", highlights: ["Turnkey chiller rigging"], deliverables: ["As-Built Mechanical Docs"], order: 4, isActive: true },
      { id: "sv-5", slug: "testing", title: "Testing", description: "Comprehensive testing and commissioning for optimal performance.", image: "/images/service-testing.jpg", icon: "Gauge", highlights: ["Hydrostatic pressure testing"], deliverables: ["TAB & Commissioning Dossiers"], order: 5, isActive: true },
      { id: "sv-6", slug: "operations", title: "Operations", description: "Reliable day-to-day operations, maintenance and performance optimization.", image: "/images/service-operations.jpg", icon: "Settings", highlights: ["Comprehensive AMC contracts"], deliverables: ["24/7 SLA-Backed Response"], order: 6, isActive: true },
    ],
    benefits: [
      { id: "bn-1", title: "Lower Operating Costs", description: "Reduce energy consumption and improve efficiency.", icon: "TrendingDown", order: 1, isActive: true },
      { id: "bn-2", title: "Higher Productivity", description: "Maintain stable, comfortable and safe working conditions.", icon: "Zap", order: 2, isActive: true },
      { id: "bn-3", title: "Equipment Reliability", description: "Extend equipment life and minimize downtime.", icon: "ShieldCheck", order: 3, isActive: true },
      { id: "bn-4", title: "Sustainable Operations", description: "Meet compliance goals and reduce environmental impact.", icon: "Leaf", order: 4, isActive: true },
    ],
    industries: [
      { id: "in-1", title: "Manufacturing & Process Plants", description: "Robust process cooling and utility loops for 24/7 production floors.", icon: "Factory", order: 1, isActive: true },
      { id: "in-2", title: "Pharmaceutical & Life Sciences", description: "GMP-compliant cleanrooms and validated HEPA air handling systems.", icon: "FlaskConical", order: 2, isActive: true },
      { id: "in-3", title: "Food & Beverage Processing", description: "Hygienic stainless-steel cooling and glycol chilling loops.", icon: "UtensilsCrossed", order: 3, isActive: true },
      { id: "in-4", title: "Electronics & Semiconductor", description: "Ultra-stable temperature and particulate control engineering.", icon: "Cpu", order: 4, isActive: true },
      { id: "in-5", title: "Automotive & Ancillary", description: "Paint shop air conditioning and energy-optimized utility retrofits.", icon: "Car", order: 5, isActive: true },
      { id: "in-6", title: "Commercial & Large Facilities", description: "High-efficiency central chiller plants and smart BMS automation.", icon: "Building2", order: 6, isActive: true },
    ],
    projects: [
      { id: "pr-1", title: "Process Cooling System", location: "Manufacturing Plant, Gujarat", category: "Process Cooling", clientName: "Gujarat Precision Polymers", capacity: "1,200 TR", description: "Redundant high-efficiency process cooling plant for continuous extrusion lines.", image: "/images/project-process-cooling.jpg", gallery: ["/images/project-process-cooling.jpg"], outcomes: ["22% lower kW/TR", "Zero unplanned shutdowns"], completionDate: "2025-11-15", isFeatured: true, isPublished: true, order: 1 },
      { id: "pr-2", title: "Industrial HVAC Upgrade", location: "Pharmaceutical Facility, Gujarat", category: "Cleanroom HVAC", clientName: "Baroda Life Sciences", capacity: "450 TR", description: "Modernization of AHUs and BMS differential pressure controls.", image: "/images/project-pharma-hvac.jpg", gallery: ["/images/project-pharma-hvac.jpg"], outcomes: ["ISO Class 7 & 8 compliance", "18% energy savings"], completionDate: "2026-02-20", isFeatured: true, isPublished: true, order: 2 },
      { id: "pr-3", title: "Utility Cooling Solution", location: "Food Processing Unit, Gujarat", category: "Utilities", clientName: "Kaira Foods Pvt Ltd", capacity: "800 TR", description: "Food-grade stainless steel glycol chilling loop with live telemetry.", image: "/images/project-food-cooling.jpg", gallery: ["/images/project-food-cooling.jpg"], outcomes: ["±0.5°C water stability", "15% less makeup water"], completionDate: "2026-06-10", isFeatured: true, isPublished: true, order: 3 },
      { id: "pr-4", title: "Central Chiller Plant Retrofit", location: "Halol, Gujarat", category: "Retrofits", clientName: "Halol Auto Ancillary", capacity: "950 TR", description: "Magnetic-bearing variable speed chillers with smart header balancing.", image: "/images/service-steel.jpg", gallery: ["/images/service-steel.jpg"], outcomes: ["27% lower peak demand"], completionDate: "2026-09-01", isFeatured: false, isPublished: true, order: 4 },
    ],
    testimonials: [
      { id: "tm-1", name: "Rajesh Mehta", role: "Plant Head", company: "Gujarat Precision Polymers", quote: "MentorOps delivered our 1,200 TR cooling loop ahead of schedule with immediate power savings.", rating: 5, order: 1, isActive: true },
      { id: "tm-2", name: "Dr. Priya Shah", role: "VP Operations", company: "Baroda Life Sciences", quote: "Passed GMP cleanroom validation cleanly with zero production interruption.", rating: 5, order: 2, isActive: true },
    ],
    enquiries: [
      { id: "en-1", name: "Anand Desai", company: "Narmada Chemicals", email: "anand@narmadachem.in", phone: "+91 98250 11223", service: "Process Cooling", message: "Looking for 600 TR chiller capacity expansion in Ankleshwar plant.", status: "NEW", createdAt: now.toISOString() },
      { id: "en-2", name: "Neha Kulkarni", company: "Aegis Pharma", email: "neha@aegispharma.com", phone: "+91 98790 44556", service: "Engineering", message: "Need GMP cleanroom HVAC audit for Block C formulation line.", status: "IN_PROGRESS", assignedTo: "System Administrator", createdAt: monthsAgo(1) },
      { id: "en-3", name: "Vikram Patel", company: "Kaira Foods Pvt Ltd", email: "vikram@kairafoods.in", phone: "+91 99040 77889", service: "Operations", message: "Interested in annual AMC contract for two utility chillers.", status: "CONVERTED", assignedTo: "Content Editor", createdAt: monthsAgo(2) },
      { id: "en-4", name: "Suresh Nair", company: "West Coast Auto", email: "suresh@westcoastauto.in", phone: "+91 98980 22334", service: "Assessment", message: "Energy audit inquiry for paint shop air handling plant.", status: "CONTACTED", createdAt: monthsAgo(3) },
      { id: "en-5", name: "Rohan Joshi", company: "Savli Steel Corp", email: "rohan@savlisteel.in", phone: "+91 98245 33445", service: "Testing", message: "Require TAB commissioning verification for new cooling towers.", status: "NEW", createdAt: monthsAgo(4) },
    ],
    consultations: [
      { id: "cs-1", name: "Kiran Joshi", company: "Surya Polymers", email: "kiran@suryapolymers.in", phone: "+91 98240 55667", service: "Full Turnkey HVAC Solution", notes: "Requesting site visit at Savli GIDC next Tuesday.", status: "NEW", createdAt: now.toISOString() },
      { id: "cs-2", name: "Meera Trivedi", company: "Orbital Electronics", email: "meera@orbitalelec.in", phone: "+91 98795 99881", service: "Detection & Monitoring", notes: "Want BMS telemetry retrofit quote for existing AHUs.", status: "CONTACTED", assignedTo: "System Administrator", createdAt: monthsAgo(1) },
    ],
    media: [
      { id: "md-1", filename: "mentorops-logo.png", originalName: "mentorops-logo.png", url: "/images/mentorops-logo.png", category: "branding", mimeType: "image/png", size: 301000, altText: "MentorOps LLP Logo", createdAt: now.toISOString() },
    ],
    seo: {
      pageSlug: "/",
      pageName: "Home Page",
      metaTitle: "MentorOps LLP | Industrial HVAC Engineering & Process Cooling Solutions",
      metaDescription: "End-to-end industrial HVAC engineering solutions from Vadodara, Gujarat.",
      keywords: "Industrial HVAC, Process Cooling, MentorOps LLP, Vadodara",
      ogImage: "/images/hero-hvac.jpg",
      canonicalUrl: "https://mentorops.in/",
      robotsIndex: true,
    },
    navigation: [
      { id: "nv-1", label: "Home", href: "#home", location: "HEADER", order: 1, isActive: true },
      { id: "nv-2", label: "About Us", href: "#why-efficient", location: "HEADER", order: 2, isActive: true },
      { id: "nv-3", label: "Industries", href: "#industries", location: "HEADER", order: 3, isActive: true },
      { id: "nv-4", label: "Projects", href: "#projects", location: "HEADER", order: 4, isActive: true },
      { id: "nv-5", label: "Contact Us", href: "#contact", location: "HEADER", order: 5, isActive: true },
    ],
    users: [
      { id: "u-1", name: "System Administrator", email: "admin@mentorops.in", role: "ADMIN", isActive: true, lastLoginAt: now.toISOString(), createdAt: monthsAgo(5) },
      { id: "u-2", name: "Content Editor", email: "editor@mentorops.in", role: "EDITOR", isActive: true, lastLoginAt: monthsAgo(1), createdAt: monthsAgo(4) },
    ],
    logs: [
      { id: "lg-1", userName: "System Administrator", action: "LOGIN", entity: "Auth", details: "Signed in to standalone admin demo mode", createdAt: now.toISOString() },
    ],
  };
}

function readStore(): LocalStore {
  if (typeof window === "undefined") return getDefaultStore();
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) {
      const def = getDefaultStore();
      localStorage.setItem(STORE_KEY, JSON.stringify(def));
      return def;
    }
    return JSON.parse(raw) as LocalStore;
  } catch {
    return getDefaultStore();
  }
}

function writeStore(store: LocalStore) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function addLog(store: LocalStore, action: string, entity: string, details?: string) {
  const user = getStoredUser();
  store.logs.unshift({
    id: `lg-${Date.now()}`,
    userName: user?.name || "Admin",
    action,
    entity,
    details,
    createdAt: new Date().toISOString(),
  });
  store.logs = store.logs.slice(0, 100);
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function getStoredUser(): StoredAdminUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredAdminUser;
  } catch {
    return null;
  }
}

export function saveAuthSession(
  accessToken: string,
  refreshToken: string,
  user?: StoredAdminUser
) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_KEY, accessToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function buildDashboard(store: LocalStore): DashboardResponse {
  const now = new Date();
  const months: { month: string; enquiries: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("en-US", { month: "short" });
    const count = store.enquiries.filter((e) => {
      const dt = new Date(e.createdAt);
      return dt.getFullYear() === d.getFullYear() && dt.getMonth() === d.getMonth();
    }).length;
    months.push({ month: label, enquiries: count });
  }

  const statuses: LeadStatus[] = [
    "NEW",
    "CONTACTED",
    "IN_PROGRESS",
    "CONVERTED",
    "CLOSED",
  ];

  return {
    kpis: {
      totalEnquiries: store.enquiries.length,
      newEnquiries: store.enquiries.filter((e) => e.status === "NEW").length,
      totalConsultations: store.consultations.length,
      totalServices: store.services.length,
      totalProjects: store.projects.length,
      totalIndustries: store.industries.length,
    },
    recentEnquiries: store.enquiries.slice(0, 5),
    recentConsultations: store.consultations.slice(0, 5),
    monthlyEnquiries: months,
    statusBreakdown: statuses.map((status) => ({
      status,
      count: store.enquiries.filter((e) => e.status === status).length,
    })),
  };
}

/**
 * Standalone local-mode API adapter (no backend connection required).
 * Persists all CRUD edits, uploads, leads, settings, and logs in localStorage.
 */
export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _requireAuth = false
): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const [cleanPath, queryStr] = path.split("?");
  const params = new URLSearchParams(queryStr || "");
  const body =
    options.body && typeof options.body === "string"
      ? (JSON.parse(options.body) as Record<string, unknown>)
      : {};
  const store = readStore();

  // --- Auth ---
  if (cleanPath === "/api/auth/login" && method === "POST") {
    const email = String(body.email || "").toLowerCase();
    const isEditor = email.includes("editor");
    const user: StoredAdminUser = {
      id: isEditor ? "u-2" : "u-1",
      name: isEditor ? "Content Editor" : "System Administrator",
      email: email || "admin@mentorops.in",
      role: isEditor ? "EDITOR" : "ADMIN",
      lastLoginAt: new Date().toISOString(),
    };
    addLog(store, "LOGIN", "Auth", `Signed in locally as ${user.email}`);
    writeStore(store);
    return {
      accessToken: `local-access-${Date.now()}`,
      refreshToken: `local-refresh-${Date.now()}`,
      user,
    } as T;
  }

  if (cleanPath === "/api/auth/logout") {
    return { ok: true } as T;
  }

  if (cleanPath === "/api/auth/me") {
    return (
      getStoredUser() || {
        id: "u-1",
        name: "System Administrator",
        email: "admin@mentorops.in",
        role: "ADMIN",
      }
    ) as T;
  }

  if (cleanPath === "/api/auth/profile" && method === "PUT") {
    const current = getStoredUser();
    const updated: StoredAdminUser = {
      id: current?.id || "u-1",
      name: String(body.name || current?.name || "System Administrator"),
      email: current?.email || "admin@mentorops.in",
      role: current?.role || "ADMIN",
    };
    saveAuthSession(
      getAccessToken() || "local-access",
      getRefreshToken() || "local-refresh",
      updated
    );
    addLog(store, "UPDATE", "Profile", "Updated display name");
    writeStore(store);
    return updated as T;
  }

  // --- Dashboard ---
  if (cleanPath === "/api/admin/dashboard") {
    return buildDashboard(store) as T;
  }

  // --- Single Document Modules ---
  const singleMap: Record<string, keyof LocalStore> = {
    "/api/admin/settings": "settings",
    "/api/admin/hero": "hero",
    "/api/admin/about": "about",
    "/api/admin/why-choose": "whyChoose",
    "/api/admin/seo": "seo",
  };

  if (singleMap[cleanPath]) {
    const key = singleMap[cleanPath];
    if (method === "GET") {
      return store[key] as T;
    }
    const updated = {
      ...(store[key] as unknown as Record<string, unknown>),
      ...body,
    };
    (store as unknown as Record<string, unknown>)[key] = updated;
    addLog(store, "UPDATE", String(key), "Saved changes locally");
    writeStore(store);
    return updated as T;
  }

  // --- Logs ---
  if (cleanPath === "/api/admin/logs") {
    return store.logs as T;
  }

  // --- Media Library ---
  if (cleanPath === "/api/admin/media") {
    const q = (params.get("q") || "").toLowerCase();
    const cat = params.get("category") || "all";
    return store.media.filter(
      (m) =>
        (cat === "all" || m.category === cat) &&
        (!q || m.originalName.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
    ) as T;
  }

  if (cleanPath === "/api/admin/media/upload" && method === "POST") {
    const fd = options.body as FormData;
    const file = fd.get("file") as File | null;
    if (!file) throw new Error("No file selected");
    const url = await fileToDataUrl(file);
    const asset: MediaRecord = {
      id: `md-${Date.now()}`,
      filename: file.name,
      originalName: file.name,
      url,
      category: String(fd.get("category") || "general"),
      mimeType: file.type,
      size: file.size,
      altText: String(fd.get("altText") || file.name),
      createdAt: new Date().toISOString(),
    };
    store.media.unshift(asset);
    addLog(store, "UPLOAD", "Media", file.name);
    writeStore(store);
    return asset as T;
  }

  if (cleanPath.startsWith("/api/admin/media/") && method === "DELETE") {
    const id = cleanPath.split("/").pop()!;
    store.media = store.media.filter((m) => m.id !== id);
    addLog(store, "DELETE", "Media", id);
    writeStore(store);
    return { ok: true } as T;
  }

  // --- Collection CRUD Modules ---
  const collectionMap: { prefix: string; key: keyof LocalStore }[] = [
    { prefix: "/api/admin/services", key: "services" },
    { prefix: "/api/admin/industries", key: "industries" },
    { prefix: "/api/admin/projects", key: "projects" },
    { prefix: "/api/admin/stats", key: "stats" },
    { prefix: "/api/admin/benefits", key: "benefits" },
    { prefix: "/api/admin/testimonials", key: "testimonials" },
    { prefix: "/api/admin/enquiries", key: "enquiries" },
    { prefix: "/api/admin/consultations", key: "consultations" },
    { prefix: "/api/admin/navigation", key: "navigation" },
    { prefix: "/api/admin/users", key: "users" },
  ];

  for (const { prefix, key } of collectionMap) {
    if (cleanPath === prefix) {
      const list = store[key] as unknown as Record<string, unknown>[];
      if (method === "GET") {
        let result = [...list];
        const q = (params.get("q") || "").toLowerCase();
        const status = params.get("status") || "ALL";
        if (status !== "ALL" && (key === "enquiries" || key === "consultations")) {
          result = result.filter((r) => r.status === status);
        }
        if (q) {
          result = result.filter((r) =>
            Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q))
          );
        }
        return result as T;
      }
      if (method === "POST") {
        const created = {
          id: `${key.slice(0, 2)}-${Date.now()}`,
          createdAt: new Date().toISOString(),
          ...body,
        };
        list.unshift(created);
        addLog(store, "CREATE", String(key), String(body.title || body.name || body.label || ""));
        writeStore(store);
        return created as T;
      }
    }

    if (cleanPath.startsWith(`${prefix}/`)) {
      const id = cleanPath.slice(prefix.length + 1);
      const list = store[key] as unknown as Record<string, unknown>[];
      const idx = list.findIndex((r) => r.id === id);
      if (method === "PUT" && idx !== -1) {
        list[idx] = { ...list[idx], ...body };
        addLog(store, "UPDATE", String(key), id);
        writeStore(store);
        return list[idx] as T;
      }
      if (method === "DELETE" && idx !== -1) {
        list.splice(idx, 1);
        addLog(store, "DELETE", String(key), id);
        writeStore(store);
        return { ok: true } as T;
      }
    }
  }

  return {} as T;
}
