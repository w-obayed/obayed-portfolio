"use client";

import type {
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import {
  DISCOVERY_TIME_SLOTS,
  getTodayIsoDate,
  MEETING_PLATFORM_OPTIONS,
  TIMEZONE_OPTIONS,
  type ProjectInquiryFormValues,
} from "@/lib/project-inquiry-schema";
import {
  MODAL_INPUT_CLASS,
  MODAL_LABEL_CLASS,
} from "@/components/sections/inquiry/ProjectInquiryStepOne";

export interface ProjectInquiryStepFourProps {
  register: UseFormRegister<ProjectInquiryFormValues>;
  watch: UseFormWatch<ProjectInquiryFormValues>;
  setValue: UseFormSetValue<ProjectInquiryFormValues>;
  errors: FieldErrors<ProjectInquiryFormValues>;
}

export function ProjectInquiryStepFour({
  register,
  watch,
  setValue,
  errors,
}: ProjectInquiryStepFourProps) {
  const values = watch();
  const selectedTime = values.preferredMeetingTime ?? "";
  const selectedPlatform = values.meetingPlatform ?? "";
  const todayIso = getTodayIsoDate();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Let&apos;s Schedule a Conversation
        </h3>
        <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
          Choose a convenient time for a quick discussion about your project.
          I&apos;ll get to know your goals and explain how we can move forward.
        </p>
      </div>

      {/* Date & Time Zone */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-meeting-date" className={MODAL_LABEL_CLASS}>
            Preferred Meeting Date{" "}
            <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="inquiry-meeting-date"
            type="date"
            min={todayIso}
            aria-required="true"
            aria-invalid={Boolean(errors.preferredMeetingDate)}
            aria-describedby={
              errors.preferredMeetingDate ? "err-meeting-date" : undefined
            }
            className={`${MODAL_INPUT_CLASS} [color-scheme:dark]`}
            {...register("preferredMeetingDate")}
          />
          {errors.preferredMeetingDate && (
            <p
              id="err-meeting-date"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.preferredMeetingDate.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-timezone" className={MODAL_LABEL_CLASS}>
            Your Time Zone <span className="text-[var(--accent)]">*</span>
          </label>
          <select
            id="inquiry-timezone"
            aria-required="true"
            aria-invalid={Boolean(errors.timeZone)}
            aria-describedby={errors.timeZone ? "err-timezone" : undefined}
            className={MODAL_INPUT_CLASS}
            {...register("timeZone")}
          >
            <option value="">Select your time zone</option>
            {TIMEZONE_OPTIONS.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
          {errors.timeZone && (
            <p
              id="err-timezone"
              role="alert"
              className="mt-1.5 text-xs text-[var(--status-error)]"
            >
              {errors.timeZone.message}
            </p>
          )}
        </div>
      </div>

      {/* Preferred Time Slots */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          Preferred Meeting Time{" "}
          <span className="text-[var(--accent)]">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {DISCOVERY_TIME_SLOTS.map((slot) => {
            const isSelected = selectedTime === slot;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("preferredMeetingTime", slot, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[44px] rounded-sm border px-3 py-2 font-mono-tech text-xs transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] font-medium text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        {errors.preferredMeetingTime && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.preferredMeetingTime.message}
          </p>
        )}
      </fieldset>

      {/* Preferred Meeting Platform */}
      <fieldset>
        <legend className={MODAL_LABEL_CLASS}>
          Preferred Meeting Platform{" "}
          <span className="text-[var(--accent)]">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {MEETING_PLATFORM_OPTIONS.map((platform) => {
            const isSelected = selectedPlatform === platform;
            return (
              <button
                key={platform}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setValue("meetingPlatform", platform, {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                }
                className={`min-h-[44px] rounded-sm border px-3.5 py-2.5 text-sm transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-muted)] font-medium text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
        {errors.meetingPlatform && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.meetingPlatform.message}
          </p>
        )}
      </fieldset>

      {/* Call Discussion Topics */}
      <div>
        <label htmlFor="inquiry-call-topics" className={MODAL_LABEL_CLASS}>
          Anything You&apos;d Like to Discuss During the Call?
        </label>
        <textarea
          id="inquiry-call-topics"
          rows={3}
          aria-invalid={Boolean(errors.callTopics)}
          className={MODAL_INPUT_CLASS}
          placeholder="Share any questions or topics you'd like to cover during our conversation."
          {...register("callTopics")}
        />
        {errors.callTopics && (
          <p role="alert" className="mt-1.5 text-xs text-[var(--status-error)]">
            {errors.callTopics.message}
          </p>
        )}
      </div>

      {/* Request-Only Transparency Notice + Compact Review Summary */}
      <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
        <p className="text-xs leading-[1.6] text-[var(--text-secondary)]">
          <span className="mr-1.5 font-mono-tech uppercase tracking-[0.12em] text-[var(--accent)]">
            Scheduling Note:
          </span>
          Your selected date and time is a preference request only—not a
          confirmed calendar booking. Availability will be confirmed by email
          after reviewing your inquiry.
        </p>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4">
          <p className="mb-2.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            INQUIRY SUMMARY
          </p>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                CONTACT
              </dt>
              <dd className="truncate text-[var(--text-primary)]">
                {values.fullName || "—"} ({values.workEmail || "—"})
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                BUDGET &amp; START
              </dt>
              <dd className="truncate text-[var(--text-primary)]">
                {values.estimatedBudget || "—"} ·{" "}
                {values.startTimeline || "—"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                SERVICES
              </dt>
              <dd className="text-[var(--text-secondary)]">
                {values.services?.length ? values.services.join(", ") : "—"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
