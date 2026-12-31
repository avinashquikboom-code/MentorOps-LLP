"use client";

import { COMPANY_STATS } from "@/data/site-content";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function StatsStrip() {
  return (
    <section
      aria-label="Company Statistics"
      className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16"
    >
      <div className="rounded-2xl bg-white shadow-xl shadow-[#002B45]/10 border border-slate-100 overflow-hidden">
        <StaggerGrid
          stagger={0.09}
          delayChildren={0.12}
          className="grid grid-cols-2 lg:grid-cols-4"
        >
          {COMPANY_STATS.map((stat, idx) => (
            <StaggerItem
              key={stat.label}
              y={16}
              duration={0.5}
              className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 px-4 py-5 sm:px-6 sm:py-7 lg:px-7 lg:py-8 hover:bg-[#f4f7f9]/60 transition-colors ${
                idx % 2 === 1 ? "border-l border-slate-100" : ""
              } ${
                idx >= 2
                  ? "border-t lg:border-t-0 lg:border-l border-slate-100"
                  : ""
              }`}
            >
              <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-[#002B45]/5 text-[#002B45] border border-[#00D5E5]/30">
                <IconRenderer
                  name={stat.icon}
                  className="h-5 w-5 sm:h-6 sm:w-6 text-[#008fa0]"
                  strokeWidth={1.8}
                />
              </div>
              <div className="min-w-0">
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#002B45] leading-none">
                  {stat.value}
                </p>
                <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                    {stat.sublabel}
                  </p>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
