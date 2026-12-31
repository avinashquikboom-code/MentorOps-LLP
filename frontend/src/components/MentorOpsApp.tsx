"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyEfficientSection } from "@/components/sections/WhyEfficientSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { ContactSection } from "@/components/sections/ContactSection";
import { ConsultationModal } from "@/components/modals/ConsultationModal";
import { DetailModal } from "@/components/modals/DetailModal";
import type { ProjectItem, ServiceItem } from "@/types/site";

export function MentorOpsApp() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [defaultService, setDefaultService] = useState<string | undefined>(
    undefined
  );
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showCapabilities, setShowCapabilities] = useState(false);

  const openConsultation = (serviceName?: string) => {
    setDefaultService(serviceName);
    setConsultationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-[100dvh] flex flex-col bg-white overflow-x-clip">
      <Header
        onOpenConsultation={openConsultation}
        onSelectService={(service) => setSelectedService(service)}
      />

      <main className="flex-1">
        <HeroSection
          onOpenConsultation={() => openConsultation()}
          onOpenCapabilities={() => setShowCapabilities(true)}
        />

        <StatsStrip />

        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
        />

        <WhyEfficientSection />

        <IndustriesSection />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <ConsultationBanner onOpenConsultation={() => openConsultation()} />

        <ContactSection />
      </main>

      <Footer onSelectService={(service) => setSelectedService(service)} />

      <ConsultationModal
        key={consultationOpen ? (defaultService ?? "default-open") : "closed"}
        isOpen={consultationOpen}
        defaultService={defaultService}
        onClose={() => setConsultationOpen(false)}
      />

      <DetailModal
        service={selectedService}
        project={selectedProject}
        showCapabilities={showCapabilities}
        onClose={() => {
          setSelectedService(null);
          setSelectedProject(null);
          setShowCapabilities(false);
        }}
        onRequestConsultation={(serviceName) => openConsultation(serviceName)}
      />
    </div>
    </MotionConfig>
  );
}
