"use client";

import { Check } from "lucide-react";
import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import {
  CURRENT_WEBSITE_OPTIONS,
  INQUIRY_SERVICES,
  type ProjectInquiryFormValues,
} from "@/lib/project-inquiry-schema";
import {
  MODAL_INPUT_CLASS,
  MODAL_LABEL_CLASS,
} from "@/components/sections/inquiry/ProjectInquiryStepOne";

export interface ProjectInquiryStepTwoProps {
  register: UseFormRegister<ProjectInquiryFormValues>;
  watch: UseFormWatch<ProjectInquiryFormValues>;
  setValue: UseFormSetValue<ProjectInquiryFormValues>;
  errors: FieldErrors<ProjectInquiryFormValues>;
}

export function ProjectInquiryStepTwo({
  register,
  watch,
  setValue,
  errors,
}: ProjectInquiryStepTwoProps) {
  const selectedServices = watch("services") ?? [];
  const selectedWebsiteStatus = watch("hasCurrentWebsite") ?? "";

  const toggleService = (service: string) => {
    const exists = selectedServices.includes(service);
    const updated = exists
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setValue("services", updated, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Tell Me About Your Project
        </h3>
        <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
          What are you looking to build? Share your ideas, goals, and
          requirements so I can understand how to help.
        </p>
      </div>

      {/* Services Multi-Select */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          What services are you interested in?{" "}
          <span className="text-[var(--accent)]">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {INQUIRY_SERVICES.map((service) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service)}
                className={`flex min-h-[46px] items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{service}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[#080808]"
                      : "border-[var(--border-strong)]"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3" />}
                </span>
              </button>
            );
          })}
        </div>
        {errors.services && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.services.message}
          </p>
        )}
      </fieldset>

      {/* Project Description */}
      <div>
        <label htmlFor="inquiry-description" className={MODAL_LABEL_CLASS}>
          Tell Me About Your Project{" "}
          <span className="text-[var(--accent)]">*</span>
        </label>
        <textarea
          id="inquiry-description"
          rows={4}
          aria-required="true"
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={
            errors.projectDescription ? "err-project-desc" : undefined
          }
          className={MODAL_INPUT_CLASS}
          placeholder="Describe your project, business goals, required features, and any specific challenges you'd like to solve."
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p
            id="err-project-desc"
            role="alert"
            className="mt-1.5 text-xs text-[var(--status-error)]"
          >
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      {/* Current Website Status */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          Do You Currently Have a Website?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CURRENT_WEBSITE_OPTIONS.map((option) => {
            const isSelected = selectedWebsiteStatus === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("hasCurrentWebsite", isSelected ? "" : option, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[44px] rounded-sm border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors sm:text-sm ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Reference Websites */}
      <div>
        <label htmlFor="inquiry-references" className={MODAL_LABEL_CLASS}>
          Reference Websites
        </label>
        <textarea
          id="inquiry-references"
          rows={2}
          aria-invalid={Boolean(errors.referenceWebsites)}
          aria-describedby="hint-references"
          className={MODAL_INPUT_CLASS}
          placeholder="Share links to websites you like or use as inspiration."
          {...register("referenceWebsites")}
        />
        <p
          id="hint-references"
          className="mt-1.5 font-mono-tech text-[10px] text-[var(--text-muted)]"
        >
          Optional — separate multiple URLs with commas or new lines.
        </p>
        {errors.referenceWebsites && (
          <p role="alert" className="mt-1 text-xs text-[var(--status-error)]">
            {errors.referenceWebsites.message}
          </p>
        )}
      </div>
    </div>
  );
}
