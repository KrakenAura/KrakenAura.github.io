"use client";

import { getLocalizedProjects } from "@/data/projects";
import { useCaseStudy } from "./CaseStudyProvider";
import { useLanguage } from "./LanguageProvider";

export default function ProjectIndex() {
  const { openCaseStudy } = useCaseStudy();
  const { lang } = useLanguage();
  const projects = getLocalizedProjects(lang);
  const readLabel = lang === "id" ? "Baca studi kasus" : "Read case study";

  return (
    <div className="divide-y divide-[#262523] border-y border-[#262523]">
      {projects.map((project) => (
        <div
          key={project.id}
          className="index-row group flex flex-col gap-3 py-5 md:grid md:grid-cols-[minmax(0,1.15fr)_64px_minmax(0,1.05fr)_minmax(0,1.7fr)_136px] md:items-center md:gap-4"
        >
          <button
            type="button"
            onClick={() => openCaseStudy(project.id)}
            className="focus-ring cursor-pointer rounded text-left text-[17px] font-semibold tracking-tight text-[#ECEBE6] transition-colors group-hover:text-[#7FB99B]"
          >
            {project.name}
          </button>

          <span className="tnum font-mono text-[13px] text-[#8B877F]">
            {project.year}
          </span>

          <span className="text-[14px] text-[#C9C6BE]">{project.role}</span>

          <span className="font-mono text-[12px] text-[#A3A098]">
            {project.stack.slice(0, 3).join(" · ")}
          </span>

          <div className="flex items-center sm:justify-end">
            <button
              type="button"
              onClick={() => openCaseStudy(project.id)}
              aria-label={`${readLabel}: ${project.name}`}
              className="focus-ring min-h-[38px] cursor-pointer whitespace-nowrap rounded-md text-[13px] font-medium text-[#ECEBE6] underline decoration-[#3A3834] underline-offset-4 transition-colors hover:decoration-[#7FB99B]"
            >
              {readLabel}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
