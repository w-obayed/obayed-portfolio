"use client";

import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import {
  BUDGET_OPTIONS,
  ENGAGEMENT_OPTIONS,
  TIMELINE_OPTIONS,
  type ProjectInquiryFormValues,
} from "@/lib/project-inquiry-schema";
import {
  MODAL_INPUT_CLASS,
  MODAL_LABEL_CLASS,
} from "@/components/sections/inquiry/ProjectInquiryStepOne";

export interface ProjectInquiryStepThreeProps {
  register: UseFormRegister<ProjectInquiryFormValues>;
  watch: UseFormWatch<ProjectInquiryFormValues>;
  setValue: UseFormSetValue<ProjectInquiryFormValues>;
  errors: FieldErrors<ProjectInquiryFormValues>;
}

export function ProjectInquiryStepThree({
  register,
  watch,
  setValue,
  errors,
}: ProjectInquiryStepThreeProps) {
  const selectedBudget = watch("estimatedBudget") ?? "";
  const selectedTimeline = watch("startTimeline") ?? "";
  const selectedEngagement = watch("engagementType") ?? "";

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Let&apos;s Discuss Your Project Scope
        </h3>
        <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
          Help me understand your budget and timeline so I can recommend the
          right solution for your needs.
        </p>
      </div>

      {/* Estimated Budget */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          What&apos;s Your Estimated Project Budget?{" "}
          <span className="text-[var(--accent)]">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {BUDGET_OPTIONS.map((budget) => {
            const isSelected = selectedBudget === budget;
            return (
              <button
                key={budget}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("estimatedBudget", budget, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[46px] rounded-sm border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] font-medium text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {budget}
              </button>
            );
          })}
        </div>
        {errors.estimatedBudget && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.estimatedBudget.message}
          </p>
        )}
      </fieldset>

      {/* Start Timeline */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          When Would You Like to Start?{" "}
          <span className="text-[var(--accent)]">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TIMELINE_OPTIONS.map((timeline) => {
            const isSelected = selectedTimeline === timeline;
            return (
              <button
                key={timeline}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("startTimeline", timeline, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[46px] rounded-sm border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] font-medium text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {timeline}
              </button>
            );
          })}
        </div>
        {errors.startTimeline && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.startTimeline.message}
          </p>
        )}
      </fieldset>

      {/* Preferred Engagement Type */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          What&apos;s Your Preferred Engagement Type?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ENGAGEMENT_OPTIONS.map((engagement) => {
            const isSelected = selectedEngagement === engagement;
            return (
              <button
                key={engagement}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("engagementType", isSelected ? "" : engagement, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[44px] rounded-sm border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] font-medium text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {engagement}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Additional Information */}
      <div>
        <label htmlFor="inquiry-additional" className={MODAL_LABEL_CLASS}>
          Any Additional Information?
        </label>
        <textarea
          id="inquiry-additional"
          rows={3}
          aria-invalid={Boolean(errors.additionalInfo)}
          className={MODAL_INPUT_CLASS}
          placeholder="Is there anything else I should know about your project, expectations, or requirements?"
          {...register("additionalInfo")}
        />
        {errors.additionalInfo && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.additionalInfo.message}
          </p>
        )}
      </div>
    </div>
  );
}
