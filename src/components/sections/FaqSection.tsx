"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <SectionShell id="faq">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Header */}
        <div className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-24">
            <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              13 · FAQ
            </p>
            <h2 className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
              Common Questions
            </h2>
            <p className="text-sm leading-[1.65] text-[var(--text-secondary)]">
              Straightforward answers on project scope, local SEO structure,
              estimate workflows, and optional AI tools.
            </p>
          </div>
        </div>

        {/* Right Accessible Accordion */}
        <div className="lg:col-span-8">
          <EditorialReveal>
            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left transition-colors"
                      >
                        <span className="font-display text-base font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)] md:text-lg">
                          {item.question}
                        </span>
                        <Plus
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:text-[var(--accent)] ${
                            isOpen ? "rotate-45 text-[var(--accent)]" : ""
                          }`}
                        />
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 pr-8 text-sm leading-[1.65] text-[var(--text-secondary)] md:text-[15px]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </SectionShell>
  );
}
