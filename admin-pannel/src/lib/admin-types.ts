export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "IN_PROGRESS"
  | "CONVERTED"
  | "CLOSED";

export interface SiteSettings {
  id: string;
  companyName: string;
  logoUrl: string;
  tagline: string;
  footerDesc: string;
  location: string;
  phone: string;
  email: string;
  supportHours: string;
  topBarTags: string[];
  linkedinUrl: string;
  youtubeUrl: string;
  copyrightText: string;
  privacyPolicy: string;
  termsConditions: string;
}

export interface HeroSectionData {
  id: string;
  badgeText: string;
  heading: string;
  highlightText: string;
  description: string;
  backgroundImage: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  isEnabled: boolean;
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  mission: string;
  vision: string;
  image: string;
  highlights: string[];
}

export interface WhyChooseData {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  badgeTitle: string;
  badgeSubtitle: string;
}

export interface StatRecord {
  id: string;
  value: string;
  label: string;
  sublabel?: string | null;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface ServiceRecord {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  highlights: string[];
  deliverables: string[];
  order: number;
  isActive: boolean;
}

export interface BenefitRecord {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  isActive: boolean;
}

export interface IndustryRecord {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string | null;
  order: number;
  isActive: boolean;
}

export interface ProjectRecord {
  id: string;
  title: string;
  location: string;
  category: string;
  clientName?: string | null;
  capacity: string;
  description: string;
  image: string;
  gallery: string[];
  outcomes: string[];
  completionDate?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
}

export interface TestimonialRecord {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  order: number;
  isActive: boolean;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  company?: string | null;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: LeadStatus;
  assignedTo?: string | null;
  internalNotes?: string | null;
  createdAt: string;
}

export interface ConsultationRecord {
  id: string;
  name: string;
  company?: string | null;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string | null;
  notes?: string | null;
  status: LeadStatus;
  assignedTo?: string | null;
  internalNotes?: string | null;
  createdAt: string;
}

export interface MediaRecord {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  category: string;
  mimeType: string;
  size: number;
  altText?: string | null;
  createdAt: string;
}

export interface SeoRecord {
  id?: string;
  pageSlug: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogImage?: string | null;
  canonicalUrl?: string | null;
  robotsIndex: boolean;
}

export interface NavRecord {
  id: string;
  label: string;
  href: string;
  location: "HEADER" | "FOOTER_QUICK";
  order: number;
  isActive: boolean;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "EDITOR";
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
}

export interface ActivityLogRecord {
  id: string;
  userName: string;
  action: string;
  entity: string;
  entityId?: string | null;
  details?: string | null;
  createdAt: string;
}

export interface DashboardResponse {
  kpis: {
    totalEnquiries: number;
    newEnquiries: number;
    totalConsultations: number;
    totalServices: number;
    totalProjects: number;
    totalIndustries: number;
  };
  recentEnquiries: EnquiryRecord[];
  recentConsultations: ConsultationRecord[];
  monthlyEnquiries: { month: string; enquiries: number }[];
  statusBreakdown: { status: LeadStatus; count: number }[];
}

export interface PublicSitePayload {
  settings: SiteSettings | null;
  hero: HeroSectionData | null;
  about: AboutSectionData | null;
  stats: StatRecord[];
  services: ServiceRecord[];
  whyChoose: WhyChooseData | null;
  benefits: BenefitRecord[];
  industries: IndustryRecord[];
  projects: ProjectRecord[];
  testimonials: TestimonialRecord[];
  seo: SeoRecord | null;
  headerNav: NavRecord[];
  footerNav: NavRecord[];
}
