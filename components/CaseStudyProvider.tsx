"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { getProjectById, localizeProject, type ProjectId } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";
import ProjectModal from "./ProjectModal";

interface CaseStudyContextValue {
  openCaseStudy: (id: ProjectId) => void;
}

const CaseStudyContext = createContext<CaseStudyContextValue | null>(null);

export function CaseStudyProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(null);

  const openCaseStudy = useCallback((id: ProjectId) => {
    setActiveProjectId(id);
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  const activeProject = activeProjectId
    ? localizeProject(getProjectById(activeProjectId), lang)
    : null;

  return (
    <CaseStudyContext.Provider value={{ openCaseStudy }}>
      {children}
      <ProjectModal
        key={activeProject?.id ?? "closed"}
        project={activeProject}
        onClose={closeCaseStudy}
      />
    </CaseStudyContext.Provider>
  );
}

export function useCaseStudy() {
  const ctx = useContext(CaseStudyContext);
  if (!ctx) {
    throw new Error("useCaseStudy must be used within CaseStudyProvider");
  }
  return ctx;
}
