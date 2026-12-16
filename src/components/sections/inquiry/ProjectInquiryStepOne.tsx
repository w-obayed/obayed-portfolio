"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ProjectInquiryFormValues } from "@/lib/project-inquiry-schema";

export const MODAL_INPUT_CLASS =
  "w-full min-h-[46px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none";

export const MODAL_LABEL_CLASS =
  "mb-2 block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]";

export interface ProjectInquiryStepOneProps {
  register: UseFormRegister<ProjectInquiryFormValues>;
  errors: FieldErrors<ProjectInquiryFormValues>;
}

export function ProjectInquiryStepOne({
  register,
  errors,
}: ProjectInquiryStepOneProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Let&apos;s Get to Know You
        </h3>
        <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
          First, tell me a little about yourself and your business so I know who
          I&apos;m working with.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-full-name" className={MODAL_LABEL_CLASS}>
            Full Name <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="inquiry-full-name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-full-name" : undefined}
            className={MODAL_INPUT_CLASS}
            placeholder="John Smith"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p
              id="err-full-name"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-work-email" className={MODAL_LABEL_CLASS}>
            Work Email <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="inquiry-work-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "err-work-email" : undefined}
            className={MODAL_INPUT_CLASS}
            placeholder="john@company.com"
            {...register("workEmail")}
          />
          {errors.workEmail && (
            <p
              id="err-work-email"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.workEmail.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-phone" className={MODAL_LABEL_CLASS}>
            Phone Number
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? "err-phone" : undefined}
            className={MODAL_INPUT_CLASS}
            placeholder="+1 (555) 000-0000"
            {...register("phoneNumber")}
          />
          {errors.phoneNumber && (
            <p
              id="err-phone"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-company" className={MODAL_LABEL_CLASS}>
            Company Name
          </label>
          <input
            id="inquiry-company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? "err-company" : undefined}
            className={MODAL_INPUT_CLASS}
            placeholder="Your company name"
            {...register("companyName")}
          />
          {errors.companyName && (
            <p
              id="err-company"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.companyName.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-website-url" className={MODAL_LABEL_CLASS}>
          Current Website URL
        </label>
        <input
          id="inquiry-website-url"
          type="url"
          autoComplete="url"
          aria-invalid={Boolean(errors.currentWebsiteUrl)}
          aria-describedby={
            errors.currentWebsiteUrl ? "err-website-url" : undefined
          }
          className={MODAL_INPUT_CLASS}
          placeholder="https://yourwebsite.com"
          {...register("currentWebsiteUrl")}
        />
        {errors.currentWebsiteUrl && (
          <p
            id="err-website-url"
            role="alert"
            className="mt-1.5 text-xs text-[var(--status-error)]"
          >
            {errors.currentWebsiteUrl.message}
          </p>
        )}
      </div>
    </div>
  );
}
