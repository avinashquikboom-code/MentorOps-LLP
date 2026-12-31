"use client";

import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";

interface HeroSectionProps {
  onOpenConsultation: () => void;
  onOpenCapabilities: () => void;
}

export function HeroSection({
  onOpenConsultation,
  onOpenCapabilities,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#002B45] text-white"
    >
      {/* Background Industrial Photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-hvac.jpg"
          alt="Industrial HVAC chiller plant with stainless steel pipelines and cooling equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />
        {/* Deep navy gradient overlay for corporate polish and high contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(98deg, rgba(0,22,38,0.96) 0%, rgba(0,43,69,0.88) 46%, rgba(0,43,69,0.56) 100%)",
          }}
        />
        {/* Subtle cyan engineering grid accent */}
        <div className="absolute inset-0 bg-engineering-grid opacity-40 pointer-events-none" />
        {/* Bottom vignette */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,22,38,0.85), transparent)",
          }}
        />
      </div>

      {/* Diagonal cyan ambient accent on right edge */}
      <div
        className="hidden lg:block absolute -right-24 top-0 h-full w-64 bg-gradient-to-b from-[#00D5E5]/20 via-[#00D5E5]/5 to-transparent -skew-x-12 pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-28 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00D5E5]/35 bg-[#00D5E5]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#00D5E5] backdrop-blur-sm animate-fade-in-up">
            <span className="h-2 w-2 rounded-full bg-[#00D5E5] animate-pulse" />
            Industrial HVAC &amp; Process Cooling Specialists
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.08] animate-fade-in-up delay-100">
            Engineering Performance Beyond{" "}
            <span className="text-[#00D5E5]">Temperature Control.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-[19px] leading-relaxed text-slate-200/95 max-w-2xl animate-fade-in-up delay-200">
            End-to-end industrial HVAC solutions — from project planning to
            long-term plant performance — with engineering expertise, reliable
            execution and continuous support.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-in-up delay-300">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#00D5E5] px-7 py-3.5 text-sm sm:text-base font-bold text-[#002B45] shadow-lg shadow-[#00D5E5]/25 hover:bg-[#00c1d1] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Get Consultation
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={onOpenCapabilities}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:border-[#00D5E5]/70 transition-all cursor-pointer"
            >
              <PlayCircle className="h-5 w-5 text-[#00D5E5]" />
              Watch Our Capabilities
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
