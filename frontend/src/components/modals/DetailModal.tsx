"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, Play, X } from "lucide-react";
import type { ProjectItem, ServiceItem } from "@/types/site";
import { IconRenderer } from "@/components/ui/IconRenderer";

interface DetailModalProps {
  service: ServiceItem | null;
  project: ProjectItem | null;
  showCapabilities: boolean;
  onClose: () => void;
  onRequestConsultation: (serviceName?: string) => void;
}

export function DetailModal({
  service,
  project,
  showCapabilities,
  onClose,
  onRequestConsultation,
}: DetailModalProps) {
  const isOpen = Boolean(service || project || showCapabilities);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#001523]/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close detail view"
          className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#001c2e]/80 text-white hover:bg-[#00D5E5] hover:text-[#002B45] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Service Detail View */}
        {service && (
          <div>
            <div className="relative h-56 w-full bg-[#002B45]">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002B45] via-[#002B45]/45 to-transparent" />
              <div className="absolute bottom-5 left-6 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D5E5] text-[#002B45]">
                  <IconRenderer name={service.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#00D5E5]">
                    HVAC Lifecycle Service
                  </p>
                  <h3 className="text-2xl font-extrabold text-white">
                    {service.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B45] mb-3">
                    Key Capabilities
                  </h4>
                  <ul className="space-y-2.5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#008fa0] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B45] mb-3">
                    Standard Deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-[#00D5E5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Available across Gujarat and pan-India industrial corridors.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const name = service.title;
                    onClose();
                    onRequestConsultation(name);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00D5E5] px-5 py-2.5 text-sm font-bold text-[#002B45] hover:bg-[#00c1d1] transition-colors cursor-pointer"
                >
                  Discuss {service.title}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Project Detail View */}
        {project && (
          <div>
            <div className="relative h-60 w-full bg-[#002B45]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002B45] via-[#002B45]/45 to-transparent" />
              <div className="absolute bottom-5 left-6 right-12">
                <span className="inline-flex rounded-full bg-[#00D5E5] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#002B45]">
                  {project.category} · {project.capacity}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 text-[#00D5E5]" />
                  {project.location}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.summary}
              </p>

              <div className="rounded-xl bg-[#f4f7f9] p-5 border border-slate-200/70">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B45] mb-3">
                  Measured Performance Outcomes
                </h4>
                <ul className="space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#008fa0] shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestConsultation(project.category);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0a3d5c] transition-colors cursor-pointer"
                >
                  Request Similar Solution
                  <ArrowRight className="h-4 w-4 text-[#00D5E5]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Watch Our Capabilities Overview */}
        {showCapabilities && (
          <div>
            <div className="relative h-64 sm:h-72 w-full bg-[#001c2e] overflow-hidden">
              <Image
                src="/images/hero-hvac.jpg"
                alt="MentorOps LLP industrial HVAC capabilities"
                fill
                className="object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001c2e] via-[#002B45]/50 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00D5E5] text-[#002B45] shadow-xl shadow-[#00D5E5]/30">
                  <Play className="h-7 w-7 fill-[#002B45] ml-0.5" />
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-white">
                  MentorOps LLP Capabilities Overview
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-200 max-w-md">
                  From heat-load audits and 3D BIM engineering to turnkey chiller
                  plant commissioning &amp; 24/7 operations.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                {[
                  { step: "01", title: "Audit & Design", desc: "Thermal profiling & BIM layouts" },
                  { step: "02", title: "Build & Test", desc: "Turnkey execution & TAB sign-off" },
                  { step: "03", title: "Monitor & Run", desc: "BMS telemetry & 24/7 O&M" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-200 bg-[#f4f7f9] p-4"
                  >
                    <p className="text-xs font-extrabold tracking-widest text-[#008fa0]">
                      PHASE {item.step}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#002B45]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Want a live technical walkthrough for your facility?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestConsultation("Full Turnkey HVAC Solution");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00D5E5] px-5 py-2.5 text-sm font-bold text-[#002B45] hover:bg-[#00c1d1] transition-colors cursor-pointer"
                >
                  Schedule Walkthrough
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
