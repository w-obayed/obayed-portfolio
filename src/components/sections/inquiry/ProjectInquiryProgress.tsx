"use client";

import { Check } from "lucide-react";

export type InquiryStep = 1 | 2 | 3 | 4;

const STEPS: Array<{ step: InquiryStep; label: string }> = [
  { step: 1, label: "Your Information" },
  { step: 2, label: "Project Details" },
  { step: 3, label: "Budget & Timeline" },
  { step: 4, label: "Discovery Call" },
];

export interface ProjectInquiryProgressProps {
  currentStep: InquiryStep;
}

export function ProjectInquiryProgress({
  currentStep,
}: ProjectInquiryProgressProps) {
  const activeStepMeta = STEPS.find((s) => s.step === currentStep) ?? STEPS[0];

  return (
    <div aria-label="Inquiry progress" className="w-full">
      {/* Desktop & Tablet Stepper */}
      <ol className="hidden grid-cols-4 gap-3 sm:grid">
        {STEPS.map(({ step, label }) => {
          const isCompleted = step < currentStep;
          const isCurrent = step === currentStep;

          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className={`border-t-2 pt-3 transition-colors ${
                isCurrent
                  ? "border-[var(--accent)]"
                  : isCompleted
                    ? "border-[var(--accent)]/60"
                    : "border-[var(--border-hairline)]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center font-mono-tech text-[10px] ${
                    isCurrent
                      ? "bg-[var(--accent)] font-medium text-[#080808]"
                      : isCompleted
                        ? "border border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent)]"
                        : "border border-[var(--border-hairline)] text-[var(--text-muted)]"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    `0${step}`
                  )}
                </span>
                <span
                  className={`truncate font-mono-tech text-[11px] uppercase tracking-[0.12em] ${
                    isCurrent
                      ? "text-[var(--text-primary)]"
                      : isCompleted
                        ? "text-[var(--text-secondary)]"
                        : "text-[var(--text-muted)]"
                  }`}
                >
                  {label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Mobile Compact Stepper (zero horizontal overflow) */}
      <div className="space-y-2.5 sm:hidden">
        <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
          <span className="text-[var(--accent)]">
            Step 0{currentStep} of 04
          </span>
          <span className="truncate text-[var(--text-primary)]">
            {activeStepMeta.label}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
          {STEPS.map(({ step }) => (
            <span
              key={step}
              className={`h-1 w-full ${
                step <= currentStep
                  ? "bg-[var(--accent)]"
                  : "bg-[var(--border-hairline)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
