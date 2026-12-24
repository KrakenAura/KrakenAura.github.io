"use client";

import type { ReactNode } from "react";
import type { ProjectId } from "@/data/projects";
import { useCaseStudy } from "./CaseStudyProvider";

interface CaseStudyTriggerProps {
  projectId: ProjectId;
  className?: string;
  children: ReactNode;
}

export default function CaseStudyTrigger({
  projectId,
  className = "",
  children,
}: CaseStudyTriggerProps) {
  const { openCaseStudy } = useCaseStudy();

  return (
    <button
      type="button"
      onClick={() => openCaseStudy(projectId)}
      className={className}
    >
      {children}
    </button>
  );
}
