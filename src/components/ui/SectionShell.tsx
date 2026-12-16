import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export interface SectionShellProps {
  id?: string;
  kicker?: string;
  heading?: string;
  headingAs?: "h1" | "h2";
  intro?: string;
  borderTop?: boolean;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
}

export function SectionShell({
  id,
  kicker,
  heading,
  headingAs = "h2",
  intro,
  borderTop = true,
  children,
  className = "",
  headerClassName = "",
}: SectionShellProps) {
  const HeadingTag = headingAs;
  return (
    <section
      id={id}
      className={[
        "scroll-mt-16 py-12 md:scroll-mt-20 md:py-20",
        borderTop ? "border-t border-[var(--border-hairline)]" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>
        {(kicker || heading || intro) && (
          <div className={`mb-10 max-w-3xl space-y-4 md:mb-12 ${headerClassName}`}>
            {kicker && (
              <p className="kicker-rule font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {kicker}
              </p>
            )}
            {heading && (
              <HeadingTag className="font-display text-[26px] leading-[1.12] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-4xl md:leading-[1.08] md:tracking-[-0.03em]">
                {heading}
              </HeadingTag>
            )}
            {intro && (
              <p className="max-w-2xl text-[15px] leading-[1.65] text-[var(--text-secondary)] md:text-base">
                {intro}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
