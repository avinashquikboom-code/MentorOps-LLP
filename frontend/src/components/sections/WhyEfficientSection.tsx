"use client";

import Image from "next/image";
import { WHY_EFFICIENT_BENEFITS } from "@/data/site-content";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function WhyEfficientSection() {
  return (
    <section
      id="why-efficient"
      className="relative bg-[#002B45] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-engineering-grid opacity-30 pointer-events-none" />

      <div className="relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Side: Industrial Cooling Tower Image with Reveal */}
          <Reveal
            y={0}
            x={-28}
            duration={0.7}
            className="relative lg:col-span-6 min-h-[340px] sm:min-h-[420px] lg:min-h-[560px]"
          >
            <div
              className="hidden lg:block absolute inset-y-0 -right-5 w-16 bg-[#00D5E5] -skew-x-[10deg] origin-bottom z-10"
              aria-hidden="true"
            />
            <div className="relative h-full w-full lg:diagonal-cyan-edge overflow-hidden">
              <Image
                src="/images/cooling-tower.jpg"
                alt="Industrial cooling towers for high-efficiency plant utilities"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,43,69,0.58) 0%, rgba(0,43,69,0.32) 60%, rgba(0,28,46,0.68) 100%)",
                }}
              />
              <div
                className="lg:hidden absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-[#00D5E5] via-[#00D5E5] to-[#008fa0]"
                aria-hidden="true"
              />
            </div>

            <div className="absolute bottom-5 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-20 rounded-xl bg-[#001c2e]/88 border border-[#00D5E5]/35 px-4 py-3 backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00D5E5]">
                Engineering Standard
              </p>
              <p className="text-sm font-semibold text-white mt-0.5">
                Energy-First Thermal Design
              </p>
            </div>
          </Reveal>

          {/* Right Side: Content Slide-in & Sequential Benefits */}
          <div className="relative z-10 lg:col-span-6 px-4 sm:px-8 lg:pl-16 lg:pr-[max(2rem,4vw)] py-14 sm:py-16 lg:py-20 flex flex-col justify-center">
            <Reveal y={0} x={24} duration={0.6}>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#00D5E5]">
                Operational Impact
              </span>
              <h2 className="mt-3 section-title font-extrabold tracking-tight text-white">
                Why Efficient HVAC Matters?
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed max-w-xl">
                In energy-intensive industrial plants, thermal engineering
                directly shapes uptime, product quality, and long-term
                profitability.
              </p>
            </Reveal>

            <StaggerGrid
              stagger={0.1}
              delayChildren={0.12}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5"
            >
              {WHY_EFFICIENT_BENEFITS.map((benefit) => (
                <StaggerItem key={benefit.title} y={16}>
                  <div className="group flex items-start gap-4 rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 hover:bg-white/10 hover:border-[#00D5E5]/45 transition-all">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00D5E5]/15 text-[#00D5E5] border border-[#00D5E5]/30 group-hover:bg-[#00D5E5] group-hover:text-[#002B45] group-hover:scale-105 transition-all duration-300">
                      <IconRenderer name={benefit.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
