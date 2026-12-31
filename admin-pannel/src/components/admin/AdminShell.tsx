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

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "settings", label: "Website Settings", icon: Settings },
  { id: "hero", label: "Hero Section", icon: Sparkles },
  { id: "about", label: "About Us", icon: Info },
  { id: "services", label: "Services", icon: Wrench },
  { id: "industries", label: "Industries", icon: Factory },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "why-choose", label: "Why Choose Us", icon: ShieldCheck },
  { id: "statistics", label: "Statistics", icon: TrendingUp },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "enquiries", label: "Enquiries / Leads", icon: Inbox },
  { id: "consultations", label: "Consultations", icon: CalendarClock },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "seo", label: "SEO Management", icon: FileSearch },
  { id: "navigation", label: "Navigation", icon: Navigation },
  { id: "footer", label: "Footer Management", icon: PanelBottom },
  { id: "users", label: "User Management", icon: Users, adminOnly: true },
  { id: "logs", label: "Activity Logs", icon: Activity },
  { id: "profile", label: "Profile Settings", icon: UserCog },
];

export function AdminShell() {
  const router = useRouter();
  const [user, setUser] = useState<StoredAdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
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
      // ignore here; auth guard below handles 401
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
      // ignore network error on logout
    }
    clearAuthSession();
    router.replace("/admin/login");
  };

  if (!authChecked) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[#f4f7f9] text-[#002B45] font-semibold text-sm">
        Verifying MentorOps Admin session...
      </div>
    );
  }

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
  const visibleNav = NAV_ITEMS.filter(
    (item) => !item.adminOnly || user?.role === "ADMIN"
  );

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardOverview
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

  return (
    <div className="min-h-[100dvh] flex bg-[#f4f7f9] overflow-x-clip">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#001c2e] text-slate-300 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
          <Logo variant="light" className="scale-90 origin-left" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {visibleNav.map((item) => {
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
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#00D5E5] text-[#002B45] font-bold"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
                {item.id === "enquiries" && (dashboard?.kpis.newEnquiries ?? 0) > 0 && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? "bg-[#002B45] text-white"
                        : "bg-[#00D5E5] text-[#002B45]"
                    }`}
                  >
                    {dashboard?.kpis.newEnquiries}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10">
          <a
            href={process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <Globe className="h-3.5 w-3.5 text-[#00D5E5]" />
            View Live Website
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden rounded-lg p-2 text-[#002B45] hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-400 font-medium">
                Admin
              </span>
              <ChevronRight className="hidden sm:inline h-4 w-4 text-slate-300" />
              <h1 className="font-bold text-[#002B45] truncate">
                {activeNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("enquiries")}
              aria-label="New enquiries notification"
              className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Bell className="h-5 w-5" />
              {(dashboard?.kpis.newEnquiries ?? 0) > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#00D5E5]" />
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#002B45] text-xs font-bold text-[#00D5E5]">
                  {user?.name?.charAt(0).toUpperCase() || "A"}
                </span>
                <span className="hidden sm:block text-left leading-tight">
                  <span className="block text-xs font-bold text-[#002B45]">
                    {user?.name}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase text-slate-500">
                    {user?.role}
                  </span>
                </span>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setActiveTab("profile");
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-[#002B45] hover:bg-slate-50 cursor-pointer"
                  >
                    <UserCog className="h-4 w-4 text-slate-500" />
                    Profile Settings
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1600px] w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
