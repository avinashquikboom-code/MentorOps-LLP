"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/site-content";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import type { ServiceItem } from "@/types/site";

interface ServiceCardProps {
  service: ServiceItem;
  onSelect: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onSelect }: ServiceCardProps) {
  return (
    <article
      onClick={() => onSelect(service)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(service);
        }
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-[#002B45]/12 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D5E5]"
    >
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#002B45]">
        <Image
          src={service.image}
          alt={`${service.title} - industrial HVAC engineering`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002B45]/75 via-[#002B45]/20 to-transparent" />

        <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D5E5] text-[#002B45] shadow-lg shadow-[#002B45]/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
          <IconRenderer name={service.icon} className="h-5 w-5" strokeWidth={2.2} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-[#002B45] group-hover:text-[#008fa0] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
          {service.description}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#002B45] group-hover:text-[#008fa0] transition-colors">
            Explore Service
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f7f9] text-[#002B45] group-hover:bg-[#00D5E5] group-hover:translate-x-1 transition-all">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#f4f7f9] py-20 lg:py-24 -mt-12 pt-28 sm:pt-32">
      <div className="site-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#008fa0]">
            End-to-End Capabilities
          </span>
          <h2 className="mt-3 section-title font-extrabold tracking-tight text-[#002B45]">
            Complete HVAC Solutions for Industrial Facilities
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A single, reliable service partner for all your industrial HVAC needs
            — from assessment and design to installation, testing and long-term
            operations.
          </p>
        </Reveal>

        <StaggerGrid
          stagger={0.09}
          className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <StaggerItem key={service.id} y={24} className="h-full">
              <ServiceCard service={service} onSelect={onSelectService} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
