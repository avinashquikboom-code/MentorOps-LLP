"use client";

import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, QUICK_LINKS, SERVICES } from "@/data/site-content";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/MotionPrimitives";
import type { ServiceItem } from "@/types/site";

interface FooterProps {
  onSelectService?: (service: ServiceItem) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#001c2e] text-slate-300 border-t border-white/10">
      <div className="site-container py-16">
        <Reveal y={18} duration={0.55}>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company */}
          <div className="space-y-5">
            <a href="#home" className="inline-block">
              <Logo variant="light" />
            </a>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-xs">
              {COMPANY_INFO.description}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MentorOps LLP on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-[#00D5E5] hover:text-[#002B45] hover:border-[#00D5E5] transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MentorOps LLP on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-[#00D5E5] hover:text-[#002B45] hover:border-[#00D5E5] transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-[#00D5E5] transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#00D5E5]/70" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  {onSelectService ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-2 text-slate-300 hover:text-[#00D5E5] transition-colors cursor-pointer text-left"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#00D5E5]/70" />
                      <span>{service.title}</span>
                    </button>
                  ) : (
                    <a
                      href="#services"
                      className="inline-flex items-center gap-2 text-slate-300 hover:text-[#00D5E5] transition-colors"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#00D5E5]/70" />
                      <span>{service.title}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-3 text-slate-300 hover:text-[#00D5E5] transition-colors group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00D5E5]/10 text-[#00D5E5] group-hover:bg-[#00D5E5] group-hover:text-[#002B45] transition-colors">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="pt-1">{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-3 text-slate-300 hover:text-[#00D5E5] transition-colors group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00D5E5]/10 text-[#00D5E5] group-hover:bg-[#00D5E5] group-hover:text-[#002B45] transition-colors">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="pt-1 break-all">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-300 hover:text-[#00D5E5] transition-colors group"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00D5E5]/10 text-[#00D5E5] group-hover:bg-[#00D5E5] group-hover:text-[#002B45] transition-colors">
                    <Globe className="h-4 w-4" />
                  </span>
                  <span className="pt-1">{COMPANY_INFO.website}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00D5E5]/10 text-[#00D5E5]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="pt-1">{COMPANY_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>
        </Reveal>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#001523]">
        <div className="site-container pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="text-center sm:text-left">
            <p>© 2026 Mentor Ops LLP. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Industrial Cooling &amp; HVAC Solutions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hover:text-[#00D5E5] transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/20">|</span>
            <a href="#contact" className="hover:text-[#00D5E5] transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
