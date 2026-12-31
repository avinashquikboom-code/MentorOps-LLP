"use client";

import { INDUSTRIES } from "@/data/site-content";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#008fa0]">
            Sectors We Support
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002B45]">
            Versatile HVAC Solutions Across Industries
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Engineered thermal systems tailored to strict regulatory, hygiene,
            and continuous-duty demands across core industrial sectors.
          </p>
        </Reveal>

        <StaggerGrid
          stagger={0.08}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {INDUSTRIES.map((industry) => (
            <StaggerItem key={industry.id} y={20}>
              <div className="group relative h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:border-[#00D5E5] hover:shadow-lg hover:shadow-[#00D5E5]/10 hover:-translate-y-1 transition-all duration-300">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f4f7f9] text-[#002B45] border border-slate-200/70 group-hover:bg-[#002B45] group-hover:text-[#00D5E5] group-hover:border-[#002B45] group-hover:scale-105 transition-all duration-300">
                  <IconRenderer
                    name={industry.icon}
                    className="h-6 w-6"
                    strokeWidth={1.8}
                  />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#002B45] group-hover:text-[#008fa0] transition-colors">
                  {industry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {industry.description}
                </p>
                <div
                  className="mt-5 h-1 w-10 rounded-full bg-[#00D5E5]/40 group-hover:w-20 group-hover:bg-[#00D5E5] transition-all duration-300"
                  aria-hidden="true"
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
