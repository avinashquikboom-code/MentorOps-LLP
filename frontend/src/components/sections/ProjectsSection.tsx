"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/data/site-content";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import type { ProjectItem } from "@/types/site";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative h-[320px] sm:h-[360px] lg:h-[390px] w-full overflow-hidden rounded-2xl bg-[#002B45] shadow-md hover:shadow-2xl hover:shadow-[#002B45]/25 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D5E5]"
    >
      <Image
        src={project.image}
        alt={`${project.title} - ${project.location}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(to top, rgba(0,22,38,0.95) 0%, rgba(0,43,69,0.52) 48%, rgba(0,43,69,0.18) 100%)",
        }}
      />

      <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#00D5E5]/90 px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#002B45] shadow-sm">
          {project.category}
        </span>
        <span className="inline-flex items-center rounded-full bg-[#001c2e]/75 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-white backdrop-blur-sm border border-white/15">
          {project.capacity}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-2xl font-bold text-white leading-snug group-hover:text-[#00D5E5] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-slate-200">
          <MapPin className="h-4 w-4 text-[#00D5E5] shrink-0" />
          <span>{project.location}</span>
        </p>

        <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00D5E5] opacity-90 group-hover:opacity-100">
          <span>View Case Study</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </div>
    </article>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll
    ? PROJECTS
    : PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="bg-[#f4f7f9] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#008fa0]">
              Proven Execution
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002B45]">
              Projects That Drive Performance
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              A glimpse of our recent HVAC projects across diverse industrial
              applications.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#002B45] bg-white px-6 py-3 text-sm font-bold text-[#002B45] hover:bg-[#002B45] hover:text-white transition-all cursor-pointer self-start md:self-auto"
          >
            {showAll ? "Show Featured Projects" : "View All Projects"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>

        <StaggerGrid
          stagger={0.11}
          className={`mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 ${
            showAll ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {displayedProjects.map((project) => (
            <StaggerItem key={project.id} y={24}>
              <ProjectCard project={project} onSelect={onSelectProject} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
