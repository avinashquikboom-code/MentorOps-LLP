"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/site-content";
import { Logo } from "@/components/ui/Logo";
import { IconRenderer } from "@/components/ui/IconRenderer";
import type { ServiceItem } from "@/types/site";

interface HeaderProps {
  onOpenConsultation: (defaultService?: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export function Header({ onOpenConsultation, onSelectService }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const sections = ["home", "services", "why-efficient", "industries", "projects", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Information Bar */}
      <div className="bg-[#001c2e] text-slate-200 border-b border-white/10 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-1.5 sm:py-2 text-[11px] sm:text-xs">
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5 gap-y-1 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-slate-200 truncate">
                <MapPin className="h-3.5 w-3.5 text-[#00D5E5] shrink-0" />
                <span className="truncate">{COMPANY_INFO.location}</span>
              </span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#00D5E5] transition-colors shrink-0 whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#00D5E5] shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="hidden md:inline-flex items-center gap-1.5 hover:text-[#00D5E5] transition-colors shrink-0"
              >
                <Mail className="h-3.5 w-3.5 text-[#00D5E5] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
            <div className="hidden lg:flex items-center gap-2.5 text-[11px] font-medium tracking-wide text-slate-300">
              {COMPANY_INFO.topBarTags.map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span className="text-[#00D5E5]/60" aria-hidden="true">
                      |
                    </span>
                  )}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`bg-white/95 backdrop-blur-md transition-all duration-300 border-b ${
          scrolled
            ? "shadow-lg shadow-[#002B45]/8 border-slate-200/90"
            : "border-slate-100"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[74px] items-center justify-between gap-4">
            <a
              href="#home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D5E5] rounded-lg"
            >
              <Logo variant="dark" priority />
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-7">
              <a
                href="#home"
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  activeSection === "home" ? "text-[#008fa0]" : "text-[#002B45] hover:text-[#00b2c2]"
                }`}
              >
                Home
                {activeSection === "home" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#00D5E5]" />
                )}
              </a>
              <a
                href="#why-efficient"
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  activeSection === "why-efficient" ? "text-[#008fa0]" : "text-[#002B45] hover:text-[#00b2c2]"
                }`}
              >
                About Us
                {activeSection === "why-efficient" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#00D5E5]" />
                )}
              </a>

              {/* Services Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#002B45] hover:text-[#00b2c2] transition-colors py-2 cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      servicesOpen ? "rotate-180 text-[#00b2c2]" : ""
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[520px] animate-fade-in">
                    <div className="rounded-2xl bg-white p-3 shadow-2xl shadow-[#002B45]/15 border border-slate-100">
                      <div className="grid grid-cols-2 gap-1.5">
                        {SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              setServicesOpen(false);
                              onSelectService(service);
                            }}
                            className="flex items-start gap-3 rounded-xl p-2.5 text-left hover:bg-[#f4f7f9] transition-colors group cursor-pointer"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#002B45]/5 text-[#002B45] group-hover:bg-[#00D5E5] group-hover:text-[#002B45] transition-colors">
                              <IconRenderer name={service.icon} className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[#002B45] group-hover:text-[#008fa0] transition-colors">
                                {service.title}
                              </span>
                              <span className="block text-xs text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                                {service.description}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-2 pt-2.5 border-t border-slate-100 flex items-center justify-between px-2.5">
                        <span className="text-xs text-slate-500">
                          Need a customized scope?
                        </span>
                        <a
                          href="#services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#002B45] hover:text-[#00b2c2] transition-colors"
                        >
                          View All Services
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a
                href="#industries"
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  activeSection === "industries" ? "text-[#008fa0]" : "text-[#002B45] hover:text-[#00b2c2]"
                }`}
              >
                Industries
                {activeSection === "industries" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#00D5E5]" />
                )}
              </a>
              <a
                href="#projects"
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  activeSection === "projects" ? "text-[#008fa0]" : "text-[#002B45] hover:text-[#00b2c2]"
                }`}
              >
                Projects
                {activeSection === "projects" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#00D5E5]" />
                )}
              </a>
              <a
                href="#contact"
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  activeSection === "contact" ? "text-[#008fa0]" : "text-[#002B45] hover:text-[#00b2c2]"
                }`}
              >
                Contact Us
                {activeSection === "contact" && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#00D5E5]" />
                )}
              </a>
            </div>

            {/* Right CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenConsultation()}
                className="hidden sm:inline-flex items-center justify-center gap-2 rounded-lg bg-[#00D5E5] px-5 py-2.5 text-sm font-bold text-[#002B45] shadow-md shadow-[#00D5E5]/25 hover:bg-[#00c1d1] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Get Consultation
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#002B45] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer (smooth accordion transition) */}
        <div
          className="lg:hidden mobile-drawer border-t border-slate-100 bg-white"
          data-open={mobileOpen}
          aria-hidden={!mobileOpen}
        >
          <div className="mobile-drawer-inner">
            <div className="mx-auto max-w-7xl px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-1">
              <a
                href="#home"
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
              >
                Home
              </a>
              <a
                href="#why-efficient"
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
              >
                About Us
              </a>
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180 text-[#00b2c2]" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 ml-3 border-l-2 border-[#00D5E5]/40 pl-3 space-y-1">
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          closeMobile();
                          onSelectService(service);
                        }}
                        className="flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-slate-600 hover:text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
                      >
                        <IconRenderer
                          name={service.icon}
                          className="h-4 w-4 text-[#00b2c2] shrink-0"
                        />
                        <span>{service.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <a
                href="#industries"
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
              >
                Industries
              </a>
              <a
                href="#projects"
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
              >
                Projects
              </a>
              <a
                href="#contact"
                onClick={closeMobile}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-[#002B45] hover:bg-[#f4f7f9] active:bg-[#e8eff3]"
              >
                Contact Us
              </a>

              <div className="pt-3 mt-2 border-t border-slate-100 space-y-3">
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex min-h-[40px] items-center gap-2 px-3 text-xs text-slate-600 break-all"
                >
                  <Mail className="h-4 w-4 text-[#00b2c2] shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    closeMobile();
                    onOpenConsultation();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#00D5E5] px-5 py-3 text-sm font-bold text-[#002B45] shadow-md shadow-[#00D5E5]/20 active:scale-[0.99] transition-transform"
                >
                  Get Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
