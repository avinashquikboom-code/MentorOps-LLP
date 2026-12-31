"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  Briefcase,
  CalendarClock,
  ChevronRight,
  ExternalLink,
  Factory,
  FileSearch,
  Globe,
  Image as ImageIcon,
  Inbox,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Navigation,
  PanelBottom,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCog,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import {
  apiFetch,
  clearAuthSession,
  getAccessToken,
  type StoredAdminUser,
} from "@/lib/api";
import type { DashboardResponse } from "@/lib/admin-types";
import { DashboardOverview } from "./DashboardOverview";
import { CrudModule } from "./CrudModule";
import { LeadsModule } from "./LeadsModule";
import { MediaLibraryModule } from "./MediaLibraryModule";
import {
  ActivityLogsModule,
  ProfileSettingsModule,
  SingleDocForm,
} from "./SettingsModules";

const ICON_OPTIONS = [
  "ClipboardCheck", "Compass", "Activity", "Wrench", "Gauge", "Settings",
  "Factory", "FlaskConical", "UtensilsCrossed", "Cpu", "Car", "Building2",
  "Award", "Users", "Headphones", "RefreshCw", "TrendingDown", "Zap",
  "ShieldCheck", "Leaf",
];

interface NavItemDef {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

const NAV_GROUPS: { title: string; items: NavItemDef[] }[] = [
  {
    title: "Overview",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Content Management",
    items: [
      { id: "hero", label: "Hero Section", icon: Sparkles },
      { id: "about", label: "About Us", icon: Info },
      { id: "services", label: "Services", icon: Wrench },
      { id: "industries", label: "Industries", icon: Factory },
      { id: "projects", label: "Projects", icon: Briefcase },
      { id: "why-choose", label: "Why Choose Us", icon: ShieldCheck },
      { id: "statistics", label: "Statistics", icon: TrendingUp },
      { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
    ],
  },
  {
    title: "Leads & Media",
    items: [
      { id: "enquiries", label: "Enquiries / Leads", icon: Inbox },
      { id: "consultations", label: "Consultations", icon: CalendarClock },
      { id: "media", label: "Media Library", icon: ImageIcon },
    ],
  },
  {
    title: "Configuration",
    items: [
      { id: "settings", label: "Website Settings", icon: Settings },
      { id: "seo", label: "SEO Management", icon: FileSearch },
      { id: "navigation", label: "Navigation", icon: Navigation },
      { id: "footer", label: "Footer Management", icon: PanelBottom },
    ],
  },
  {
    title: "System & Security",
    items: [
      { id: "users", label: "User Management", icon: Users, adminOnly: true },
      { id: "logs", label: "Activity Logs", icon: Activity },
      { id: "profile", label: "Profile Settings", icon: UserCog },
    ],
  },
];

const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

export function AdminShell() {
  const router = useRouter();
  const [user, setUser] = useState<StoredAdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [dashLoading, setDashLoading] = useState(true);

  const loadDashboard = async () => {
    setDashLoading(true);
    try {
      const data = await apiFetch<DashboardResponse>(
        "/api/admin/dashboard",
        {},
        true
      );
      setDashboard(data);
    } catch {
      // auth guard handles unauthorized session
    } finally {
      setDashLoading(false);
    }
  };

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    apiFetch<StoredAdminUser>("/api/auth/me", {}, true)
      .then((me) => {
        setUser(me);
        setAuthChecked(true);
        loadDashboard();
      })
      .catch(() => {
        clearAuthSession();
        router.replace("/admin/login");
      });
  }, [router]);

  const handleLogout = async () => {
    try {
      await apiFetch("/api/auth/logout", { method: "POST" }, true);
    } catch {
      // ignore network error
    }
    clearAuthSession();
    router.replace("/admin/login");
  };

  if (!authChecked) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-3 bg-[#f4f7fa]">
        <div className="h-9 w-9 rounded-full border-3 border-[#002B45]/15 border-t-[#00D5E5] animate-spin" />
        <p className="text-sm font-semibold text-[#002B45]">
          Loading MentorOps Admin...
        </p>
      </div>
    );
  }

  const activeNav =
    ALL_NAV_ITEMS.find((n) => n.id === activeTab) || ALL_NAV_ITEMS[0];
  const activeGroup = NAV_GROUPS.find((g) =>
    g.items.some((item) => item.id === activeTab)
  );
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardOverview
            userName={user?.name}
            data={dashboard}
            loading={dashLoading}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        );
      case "settings":
        return (
          <SingleDocForm
            endpoint="/api/admin/settings"
            title="Website Settings"
            description="Global contact information, logo, top bar tags, social links, and legal copy."
            fields={[
              { key: "companyName", label: "Company Name", type: "text" },
              { key: "logoUrl", label: "Logo URL", type: "text" },
              { key: "phone", label: "Contact Phone", type: "text" },
              { key: "email", label: "Contact Email", type: "text" },
              { key: "location", label: "Office Address", type: "text" },
              { key: "supportHours", label: "Support Hours", type: "text" },
              { key: "linkedinUrl", label: "LinkedIn URL", type: "text" },
              { key: "youtubeUrl", label: "YouTube URL", type: "text" },
              { key: "topBarTags", label: "Top Bar Tags (one per line)", type: "list" },
              { key: "tagline", label: "Tagline", type: "text" },
            ]}
          />
        );
      case "hero":
        return (
          <SingleDocForm
            endpoint="/api/admin/hero"
            title="Hero Section Management"
            description="Update headline, cyan highlight text, CTA links, background image, and visibility."
            previewHero
            fields={[
              { key: "badgeText", label: "Top Badge Text", type: "text" },
              { key: "heading", label: "Main Heading", type: "text" },
              { key: "highlightText", label: "Highlighted Cyan Text", type: "text" },
              { key: "backgroundImage", label: "Background Image URL", type: "text" },
              { key: "primaryCtaText", label: "Primary CTA Text", type: "text" },
              { key: "primaryCtaLink", label: "Primary CTA Link", type: "text" },
              { key: "secondaryCtaText", label: "Secondary CTA Text", type: "text" },
              { key: "isEnabled", label: "Enable Hero Section", type: "boolean" },
              { key: "description", label: "Hero Description", type: "textarea" },
            ]}
          />
        );
      case "about":
        return (
          <SingleDocForm
            endpoint="/api/admin/about"
            title="About Us Content"
            description="Manage company overview, mission, vision, and key highlights."
            fields={[
              { key: "eyebrow", label: "Eyebrow Label", type: "text" },
              { key: "heading", label: "Heading", type: "text" },
              { key: "image", label: "Image URL", type: "text" },
              { key: "description", label: "Description", type: "textarea" },
              { key: "mission", label: "Mission", type: "textarea" },
              { key: "vision", label: "Vision", type: "textarea" },
              { key: "highlights", label: "Highlights (one per line)", type: "list" },
            ]}
          />
        );
      case "services":
        return (
          <CrudModule
            title="Service"
            endpoint="/api/admin/services"
            onChanged={loadDashboard}
            displayColumns={[
              { key: "title", label: "Title" },
              { key: "icon", label: "Icon" },
              { key: "order", label: "Order" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "title", label: "Service Title", type: "text", required: true },
              { key: "description", label: "Description", type: "textarea", required: true },
              { key: "image", label: "Service Image URL", type: "text", placeholder: "/images/service-assessment.jpg" },
              { key: "icon", label: "Icon", type: "select", options: ICON_OPTIONS },
              { key: "highlights", label: "Highlights (one per line)", type: "list" },
              { key: "deliverables", label: "Deliverables (one per line)", type: "list" },
              { key: "order", label: "Display Order", type: "number" },
              { key: "isActive", label: "Active on Website", type: "boolean" },
            ]}
          />
        );
      case "industries":
        return (
          <CrudModule
            title="Industry"
            endpoint="/api/admin/industries"
            onChanged={loadDashboard}
            displayColumns={[
              { key: "title", label: "Industry" },
              { key: "icon", label: "Icon" },
              { key: "order", label: "Order" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "title", label: "Industry Title", type: "text", required: true },
              { key: "description", label: "Description", type: "textarea", required: true },
              { key: "icon", label: "Icon", type: "select", options: ICON_OPTIONS },
              { key: "image", label: "Optional Image URL", type: "text" },
              { key: "order", label: "Display Order", type: "number" },
              { key: "isActive", label: "Enabled", type: "boolean" },
            ]}
          />
        );
      case "projects":
        return (
          <CrudModule
            title="Project"
            endpoint="/api/admin/projects"
            onChanged={loadDashboard}
            displayColumns={[
              { key: "title", label: "Project" },
              { key: "category", label: "Category" },
              { key: "location", label: "Location" },
              { key: "isFeatured", label: "Featured" },
              { key: "isPublished", label: "Published" },
            ]}
            defaultValues={{ isFeatured: false, isPublished: true }}
            fields={[
              { key: "title", label: "Project Title", type: "text", required: true },
              { key: "category", label: "Category", type: "text", required: true },
              { key: "location", label: "Location", type: "text", required: true },
              { key: "clientName", label: "Client Name", type: "text" },
              { key: "capacity", label: "System Capacity", type: "text", placeholder: "e.g. 1,200 TR" },
              { key: "completionDate", label: "Completion Date", type: "date" },
              { key: "image", label: "Cover Image URL", type: "text", required: true },
              { key: "gallery", label: "Gallery URLs (one per line)", type: "list" },
              { key: "description", label: "Project Description", type: "textarea", required: true },
              { key: "outcomes", label: "Outcomes (one per line)", type: "list" },
              { key: "order", label: "Display Order", type: "number" },
              { key: "isFeatured", label: "Featured Project", type: "boolean" },
              { key: "isPublished", label: "Published on Website", type: "boolean" },
            ]}
          />
        );
      case "why-choose":
        return (
          <div className="space-y-6">
            <SingleDocForm
              endpoint="/api/admin/why-choose"
              title="Why Choose Us Section"
              description="Configure heading, cooling tower image, and floating badge."
              fields={[
                { key: "eyebrow", label: "Eyebrow", type: "text" },
                { key: "heading", label: "Heading", type: "text" },
                { key: "image", label: "Section Image URL", type: "text" },
                { key: "badgeTitle", label: "Badge Title", type: "text" },
                { key: "badgeSubtitle", label: "Badge Subtitle", type: "text" },
                { key: "description", label: "Description", type: "textarea" },
              ]}
            />
            <CrudModule
              title="Benefit"
              endpoint="/api/admin/benefits"
              displayColumns={[
                { key: "title", label: "Benefit" },
                { key: "icon", label: "Icon" },
                { key: "order", label: "Order" },
                { key: "isActive", label: "Active" },
              ]}
              fields={[
                { key: "title", label: "Title", type: "text", required: true },
                { key: "description", label: "Description", type: "textarea", required: true },
                { key: "icon", label: "Icon", type: "select", options: ICON_OPTIONS },
                { key: "order", label: "Order", type: "number" },
                { key: "isActive", label: "Active", type: "boolean" },
              ]}
            />
          </div>
        );
      case "statistics":
        return (
          <CrudModule
            title="Statistic"
            endpoint="/api/admin/stats"
            displayColumns={[
              { key: "value", label: "Value" },
              { key: "label", label: "Label" },
              { key: "order", label: "Order" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "value", label: "Metric Value", type: "text", required: true, placeholder: "e.g. 50+" },
              { key: "label", label: "Label", type: "text", required: true },
              { key: "sublabel", label: "Sublabel (optional)", type: "text" },
              { key: "icon", label: "Icon", type: "select", options: ICON_OPTIONS },
              { key: "order", label: "Order", type: "number" },
              { key: "isActive", label: "Active", type: "boolean" },
            ]}
          />
        );
      case "testimonials":
        return (
          <CrudModule
            title="Testimonial"
            endpoint="/api/admin/testimonials"
            displayColumns={[
              { key: "name", label: "Client" },
              { key: "company", label: "Company" },
              { key: "rating", label: "Rating" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "name", label: "Name", type: "text", required: true },
              { key: "role", label: "Role", type: "text", required: true },
              { key: "company", label: "Company", type: "text", required: true },
              { key: "quote", label: "Quote", type: "textarea", required: true },
              { key: "rating", label: "Rating (1-5)", type: "number" },
              { key: "order", label: "Order", type: "number" },
              { key: "isActive", label: "Active", type: "boolean" },
            ]}
          />
        );
      case "enquiries":
        return <LeadsModule mode="enquiries" onUpdated={loadDashboard} />;
      case "consultations":
        return <LeadsModule mode="consultations" onUpdated={loadDashboard} />;
      case "media":
        return <MediaLibraryModule />;
      case "seo":
        return (
          <SingleDocForm
            endpoint="/api/admin/seo"
            method="POST"
            title="SEO Management"
            description="Edit meta title, description, keywords, OG image, canonical URL, and indexing."
            fields={[
              { key: "pageSlug", label: "Page Slug", type: "text", placeholder: "/" },
              { key: "pageName", label: "Page Name", type: "text", placeholder: "Home Page" },
              { key: "metaTitle", label: "Meta Title", type: "text" },
              { key: "ogImage", label: "Open Graph Image URL", type: "text" },
              { key: "canonicalUrl", label: "Canonical URL", type: "text" },
              { key: "keywords", label: "Keywords", type: "text" },
              { key: "metaDescription", label: "Meta Description", type: "textarea" },
              { key: "robotsIndex", label: "Allow Search Engine Indexing", type: "boolean" },
            ]}
          />
        );
      case "navigation":
        return (
          <CrudModule
            title="Navigation Link"
            endpoint="/api/admin/navigation"
            displayColumns={[
              { key: "label", label: "Label" },
              { key: "href", label: "Href" },
              { key: "location", label: "Location" },
              { key: "order", label: "Order" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "label", label: "Link Label", type: "text", required: true },
              { key: "href", label: "URL / Anchor", type: "text", required: true },
              { key: "location", label: "Location", type: "select", options: ["HEADER", "FOOTER_QUICK"] },
              { key: "order", label: "Order", type: "number" },
              { key: "isActive", label: "Active", type: "boolean" },
            ]}
          />
        );
      case "footer":
        return (
          <SingleDocForm
            endpoint="/api/admin/settings"
            title="Footer & Legal Management"
            description="Manage footer description, copyright line, privacy policy, and terms."
            fields={[
              { key: "footerDesc", label: "Footer Description", type: "textarea" },
              { key: "copyrightText", label: "Copyright Text", type: "text" },
              { key: "privacyPolicy", label: "Privacy Policy", type: "textarea" },
              { key: "termsConditions", label: "Terms & Conditions", type: "textarea" },
            ]}
          />
        );
      case "users":
        return (
          <CrudModule
            title="Admin User"
            endpoint="/api/admin/users"
            allowDelete={false}
            displayColumns={[
              { key: "name", label: "Name" },
              { key: "email", label: "Email" },
              { key: "role", label: "Role" },
              { key: "isActive", label: "Active" },
            ]}
            fields={[
              { key: "name", label: "Full Name", type: "text", required: true },
              { key: "email", label: "Email", type: "text", required: true },
              { key: "password", label: "Password (required for new user)", type: "text", required: true },
              { key: "role", label: "Role", type: "select", options: ["ADMIN", "EDITOR"] },
              { key: "isActive", label: "Active Account", type: "boolean" },
            ]}
          />
        );
      case "logs":
        return <ActivityLogsModule />;
      case "profile":
        return (
          <ProfileSettingsModule
            currentName={user?.name || ""}
            onNameUpdated={(name) =>
              setUser((prev) => (prev ? { ...prev, name } : prev))
            }
          />
        );
      default:
        return null;
    }
  };

  const newEnqCount = dashboard?.kpis.newEnquiries ?? 0;

  return (
    <div className="min-h-[100dvh] flex bg-[#f4f7fa] overflow-x-clip">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#001829]/60 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[268px] shrink-0 bg-[#001829] text-slate-300 flex flex-col border-r border-white/10 transition-transform duration-250 lg:sticky lg:top-0 lg:h-[100dvh] lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo Area */}
        <div className="flex items-center justify-between px-4 h-[72px] border-b border-white/10">
          <Logo variant="light" className="scale-[0.86] origin-left" priority />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 overflow-y-auto sidebar-scroll px-3 py-4 space-y-5">
          {NAV_GROUPS.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !item.adminOnly || user?.role === "ADMIN"
            );
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.title}>
                <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#00D5E5]/20 to-[#00D5E5]/5 text-white font-bold"
                            : "text-slate-300/90 hover:bg-white/5 hover:text-white font-medium"
                        }`}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#00D5E5]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#00D5E5]" : "text-slate-400"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                        {item.id === "enquiries" && newEnqCount > 0 && (
                          <span className="ml-auto rounded-full bg-[#00D5E5] px-2 py-0.5 text-[10px] font-extrabold text-[#001829]">
                            {newEnqCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Bottom Website Link */}
        <div className="p-3.5 border-t border-white/10">
          <a
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D5E5]/30 bg-[#00D5E5]/10 px-3 py-2.5 text-xs font-bold text-[#00D5E5] hover:bg-[#00D5E5] hover:text-[#001829] transition-colors"
          >
            <Globe className="h-3.5 w-3.5" />
            Open Live Website
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-[72px] bg-white/95 backdrop-blur-md border-b border-slate-200/90 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden rounded-xl border border-slate-200 p-2 text-[#002B45] hover:bg-slate-50"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <span>{activeGroup?.title || "Admin"}</span>
                <ChevronRight className="h-3 w-3" />
                <span className="text-[#00a9b8]">{activeNav.label}</span>
              </div>
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#002B45] truncate leading-tight">
                {activeNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#002B45] hover:border-[#00D5E5] hover:bg-white transition-colors"
            >
              <Globe className="h-3.5 w-3.5 text-[#00a9b8]" />
              Live Site
            </a>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <Bell className="h-4.5 w-4.5" />
                {newEnqCount > 0 && (
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#00D5E5] ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-[#002B45]/12 p-4 z-50">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#002B45]">
                    Notifications
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="rounded-xl bg-[#f4f7fa] p-3 border border-slate-100">
                      <p className="font-bold text-[#002B45]">
                        {newEnqCount} New Enquir{newEnqCount === 1 ? "y" : "ies"}
                      </p>
                      <p className="text-slate-500 mt-0.5">
                        Awaiting engineering team follow-up.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          setActiveTab("enquiries");
                        }}
                        className="mt-2 font-bold text-[#00a9b8] hover:underline cursor-pointer"
                      >
                        Open Enquiries →
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white pl-2 pr-3 py-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#002B45] text-xs font-extrabold text-[#00D5E5]">
                  {user?.name?.charAt(0).toUpperCase() || "A"}
                </span>
                <span className="hidden sm:block text-left leading-tight">
                  <span className="block text-xs font-bold text-[#002B45]">
                    {user?.name}
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#00a9b8]">
                    {user?.role}
                  </span>
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-[#002B45]/12 py-1.5 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-[#002B45] truncate">
                      {user?.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setActiveTab("profile");
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[#002B45] hover:bg-slate-50 cursor-pointer"
                  >
                    <UserCog className="h-4 w-4 text-slate-500" />
                    Profile Settings
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
