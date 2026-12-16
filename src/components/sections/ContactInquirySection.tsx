"use client";

import { ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { useProjectInquiry } from "@/components/sections/inquiry/ProjectInquiryProvider";

const MODAL_STEP_PREVIEW = [
  { step: "01", label: "Your Information" },
  { step: "02", label: "Project Details" },
  { step: "03", label: "Budget & Timeline" },
  { step: "04", label: "Discovery Call" },
];

export function ContactInquirySection() {
  const { openInquiryModal } = useProjectInquiry();

  return (
    <SectionShell id="contact">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Existing Section 14 Heading & Guidance */}
        <div className="space-y-6 lg:col-span-5">
          <EditorialReveal>
            <div className="space-y-4">
              <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                14 · PROJECT INQUIRY
              </p>
              <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                Tell Us About Your Website Project.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                Share your services, your coverage areas, and what you want your
                website to accomplish. We review every inquiry personally to
                prepare a practical scope discussion.
              </p>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="editorial-plate space-y-3 p-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                HELPFUL DETAILS TO INCLUDE
              </p>
              <ul className="space-y-2 text-xs leading-[1.6] text-[var(--text-secondary)]">
                <li>
                  • Whether you need a new website or improvements to an existing
                  one.
                </li>
                <li>• Your primary home-service trade and core services.</li>
                <li>• Cities, counties, or regions your team serves.</li>
                <li>
                  • Whether you also want to discuss optional AI chat or voice
                  tools.
                </li>
              </ul>
            </div>
          </EditorialReveal>
        </div>

        {/* Right Column — Prominent Inquiry Modal Launcher */}
        <div className="lg:col-span-7">
          <EditorialReveal stable delay={0.04}>
            <div className="editorial-plate space-y-6 p-6 sm:p-8 md:p-10">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <span>4-STEP PROJECT INQUIRY</span>
                <span className="text-[var(--accent)]">GUIDED BRIEF</span>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={(event) => openInquiryModal(event.currentTarget)}
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[#080808] transition-all duration-150 hover:brightness-110 active:scale-[0.99] sm:w-auto"
                >
                  <span>Start a Project Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <p className="text-sm leading-[1.6] text-[var(--text-secondary)]">
                  Tell me about your project, goals, budget, and timeline.
                </p>
              </div>

              <ol className="grid grid-cols-2 gap-px border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-4">
                {MODAL_STEP_PREVIEW.map((item) => (
                  <li
                    key={item.step}
                    className="bg-[var(--bg-primary)] p-3.5 font-mono-tech"
                  >
                    <span className="block text-[10px] text-[var(--accent)]">
                      {item.step}
                    </span>
                    <span className="mt-1 block text-[11px] text-[var(--text-secondary)]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </SectionShell>
  );
}
