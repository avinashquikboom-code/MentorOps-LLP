"use client";

import { ArrowRight, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/site-content";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ConsultationBannerProps {
  onOpenConsultation: () => void;
}

export function ConsultationBanner({
  onOpenConsultation,
}: ConsultationBannerProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 bg-[#002B45]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, #001c2e 0%, #002B45 38%, #006b82 74%, #00D5E5 100%)",
        }}
      />
      <div className="absolute inset-0 bg-engineering-grid opacity-30 pointer-events-none" />

      <div
        className="hidden sm:block absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute right-10 -bottom-24 h-56 w-56 rounded-full border border-white/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              Speak With Our Engineers
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ready to Optimize Your Plant Performance?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-100/95 leading-relaxed">
              Talk to our experts and get a customized HVAC solution for your
              facility.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-white px-7 py-4 text-sm sm:text-base font-bold text-[#002B45] shadow-xl shadow-[#001c2e]/25 hover:bg-[#f4f7f9] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Get a Free Consultation
              <ArrowRight className="h-4.5 w-4.5 text-[#008fa0]" />
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-[#002B45]/30 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm hover:bg-[#002B45]/55 transition-colors"
            >
              <Phone className="h-4 w-4 text-[#00D5E5]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
