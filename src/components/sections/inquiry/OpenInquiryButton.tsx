"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useProjectInquiry } from "@/components/sections/inquiry/ProjectInquiryProvider";

export interface OpenInquiryButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  onBeforeOpen?: () => void;
}

export function OpenInquiryButton({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  onBeforeOpen,
}: OpenInquiryButtonProps) {
  const { openInquiryModal } = useProjectInquiry();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      className={className}
      onClick={(event) => {
        onBeforeOpen?.();
        openInquiryModal(event.currentTarget);
      }}
    >
      {children}
    </Button>
  );
}
