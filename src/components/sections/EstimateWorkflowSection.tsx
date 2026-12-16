import { Check } from "lucide-react";
import {
  ESTIMATE_CONFIRMATION_MESSAGE,
  ESTIMATE_DISCLOSURE_NOTE,
  ESTIMATE_EMAIL_SUBJECT,
  ESTIMATE_FORM_FIELDS,
  ESTIMATE_SECTION_COPY,
  ESTIMATE_WORKFLOW_STEPS,
} from "@/data/process";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";

const FIELD_SAMPLE_VALUES: Record<string, string> = {
  Name: "[Customer Name]",
  Phone: "[Phone Number]",
  Email: "[Customer Email]",
  "Service needed": "[Selected Service]",
  "Service address": "[Street / City / ZIP]",
  "Project details / property notes": "[Scope & Property Notes]",
  Urgency: "[Requested Timeframe]",
  "Optional photo or file attachments": "[Optional Uploaded File]",
};

export function EstimateWorkflowSection() {
  return (
    <SectionShell
      id="lead-capture"
      kicker={ESTIMATE_SECTION_COPY.kicker}
      heading={ESTIMATE_SECTION_COPY.heading}
      intro={ESTIMATE_SECTION_COPY.intro}
    >
      {/* 6-Step Workflow Pipeline */}
      <EditorialReveal>
        {/* Desktop & Tablet Matrix */}
        <ol className="mb-8 hidden gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] md:grid md:grid-cols-3 lg:mb-10 lg:grid-cols-6">
          {ESTIMATE_WORKFLOW_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between gap-3 bg-[var(--bg-surface)] p-4 md:p-5"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                {step.number}
              </span>
              <span className="text-xs leading-[1.55] font-medium text-[var(--text-primary)]">
                {step.title}
              </span>
            </li>
          ))}
        </ol>

        {/* Mobile Vertical Spine Timeline */}
        <ol className="relative mb-8 flex flex-col gap-4 border-l border-[var(--border-hairline)] pl-6 md:hidden">
          {ESTIMATE_WORKFLOW_STEPS.map((step) => (
            <li key={step.number} className="relative">
              <span
                className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-primary)]"
                aria-hidden="true"
              />
              <p className="text-sm leading-[1.55] text-[var(--text-primary)]">
                <span className="mr-2 font-mono-tech text-xs text-[var(--accent)]">
                  {step.number}
                </span>
                {step.title}
              </p>
            </li>
          ))}
        </ol>
      </EditorialReveal>

      {/* Two Editorial UI Preview Cards */}
      <EditorialReveal delay={0.06}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Card A: Business Notification Email Preview */}
          <div className="editorial-plate p-5 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span>CARD A // BUSINESS NOTIFICATION PREVIEW</span>
              <span className="text-[var(--accent)]">WHEN CONFIGURED</span>
            </div>

            <p className="mb-4 font-display text-base font-semibold text-[var(--text-primary)]">
              {ESTIMATE_EMAIL_SUBJECT}
            </p>

            <dl className="divide-y divide-[var(--border-hairline)] font-mono-tech text-xs">
              {ESTIMATE_FORM_FIELDS.map((field) => (
                <div
                  key={field}
                  className="flex items-baseline justify-between gap-4 py-2.5"
                >
                  <dt className="text-[var(--text-muted)]">{field}</dt>
                  <dd className="text-right text-[var(--text-secondary)]">
                    {FIELD_SAMPLE_VALUES[field] ?? "[Submitted Value]"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Card B: Customer Confirmation Preview */}
          <div className="editorial-plate flex flex-col justify-between p-5 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span>CARD B // CUSTOMER CONFIRMATION PREVIEW</span>
              <span>ON-SCREEN STATE</span>
            </div>

            <div className="my-auto space-y-4 py-4">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center border border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent)]"
              >
                <Check className="h-5 w-5" />
              </div>

              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] md:text-2xl">
                Estimate Request Received
              </h3>

              <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
                {ESTIMATE_CONFIRMATION_MESSAGE}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-xs leading-[1.6] text-[var(--text-muted)]">
              {ESTIMATE_DISCLOSURE_NOTE}
            </div>
          </div>
        </div>
      </EditorialReveal>
    </SectionShell>
  );
}
