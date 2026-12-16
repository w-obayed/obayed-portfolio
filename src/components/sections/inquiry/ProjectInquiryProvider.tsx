"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ProjectInquiryModal } from "@/components/sections/inquiry/ProjectInquiryModal";

interface ProjectInquiryContextValue {
  openInquiryModal: (triggerEl?: HTMLElement | null) => void;
  closeInquiryModal: () => void;
}

const ProjectInquiryContext = createContext<ProjectInquiryContextValue | null>(
  null
);

export function useProjectInquiry(): ProjectInquiryContextValue {
  const ctx = useContext(ProjectInquiryContext);
  if (!ctx) {
    throw new Error(
      "useProjectInquiry must be used within a ProjectInquiryProvider."
    );
  }
  return ctx;
}

export function ProjectInquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openInquiryModal = useCallback((triggerEl?: HTMLElement | null) => {
    returnFocusRef.current =
      triggerEl ??
      (typeof document !== "undefined"
        ? (document.activeElement as HTMLElement | null)
        : null);
    setIsOpen(true);
  }, []);

  const closeInquiryModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ProjectInquiryContext.Provider
      value={{ openInquiryModal, closeInquiryModal }}
    >
      {children}
      <ProjectInquiryModal
        isOpen={isOpen}
        onClose={closeInquiryModal}
        returnFocusRef={returnFocusRef}
      />
    </ProjectInquiryContext.Provider>
  );
}
