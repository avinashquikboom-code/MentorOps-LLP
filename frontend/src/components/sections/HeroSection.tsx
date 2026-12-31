"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { PREMIUM_EASE } from "@/components/ui/MotionPrimitives";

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
      {/* Background Industrial Photography with subtle zoom-in */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.2, ease: PREMIUM_EASE }}
      >
        <Image
          src="/images/hero-hvac.jpg"
          alt="Industrial HVAC chiller plant with stainless steel pipelines and cooling equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(98deg, rgba(0,22,38,0.96) 0%, rgba(0,43,69,0.88) 46%, rgba(0,43,69,0.56) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-engineering-grid opacity-40 pointer-events-none" />
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,22,38,0.85), transparent)",
          }}
        />
      </motion.div>

      <div
        className="hidden lg:block absolute -right-24 top-0 h-full w-64 bg-gradient-to-b from-[#00D5E5]/20 via-[#00D5E5]/5 to-transparent -skew-x-12 pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: PREMIUM_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00D5E5]/35 bg-[#00D5E5]/10 px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#00D5E5] backdrop-blur-sm max-w-full"
          >
            <span className="h-2 w-2 rounded-full bg-[#00D5E5] animate-pulse shrink-0" />
            <span className="truncate">
              Industrial HVAC &amp; Process Cooling Specialists
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: PREMIUM_EASE }}
            className="mt-5 sm:mt-6 text-[clamp(2rem,5.4vw,3.65rem)] font-extrabold tracking-tight text-white leading-[1.1] sm:leading-[1.08]"
          >
            Engineering Performance Beyond{" "}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28, ease: PREMIUM_EASE }}
              className="text-[#00D5E5]"
            >
              Temperature Control.
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: PREMIUM_EASE }}
            className="mt-4 sm:mt-6 text-[15px] sm:text-lg lg:text-[19px] leading-relaxed text-slate-200/95 max-w-2xl"
          >
            End-to-end industrial HVAC solutions — from project planning to
            long-term plant performance — with engineering expertise, reliable
            execution and continuous support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: PREMIUM_EASE }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#00D5E5] px-7 py-3.5 text-sm sm:text-base font-bold text-[#002B45] shadow-lg shadow-[#00D5E5]/25 hover:bg-[#00c1d1] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Get Consultation
              <ArrowRight className="h-4.5 w-4.5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenCapabilities}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 hover:border-[#00D5E5]/70 transition-all cursor-pointer"
            >
              <PlayCircle className="h-5 w-5 text-[#00D5E5] shrink-0" />
              Watch Our Capabilities
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
