"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useProjectInquiry } from "@/components/sections/inquiry/ProjectInquiryProvider";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openInquiryModal } = useProjectInquiry();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const rafId = window.requestAnimationFrame(() => {
      firstDrawerLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-hairline)] bg-[#080808]/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/#top"
          onClick={() => setMobileMenuOpen(false)}
          className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
        >
          {SITE_CONFIG.agencyName}
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center md:flex">
          <Button
            type="button"
            size="sm"
            variant="primary"
            onClick={(event) => openInquiryModal(event.currentTarget)}
          >
            {SITE_CONFIG.primaryCta.label}
          </Button>
        </div>

        {/* Mobile Compact CTA + Accessible Drawer Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={(event) => {
              setMobileMenuOpen(false);
              openInquiryModal(event.currentTarget);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-3.5 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#080808] transition-all active:scale-95"
          >
            {SITE_CONFIG.primaryCta.mobileLabel}
          </button>
          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] active:scale-95"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] md:hidden"
        >
          <Container className="py-6">
            <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {SITE_CONFIG.navLinks.map((item, index) => (
                <Link
                  key={item.href}
                  ref={index === 0 ? firstDrawerLinkRef : undefined}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between font-display text-lg font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <span>{item.label}</span>
                  <span
                    className="font-mono-tech text-xs text-[var(--text-muted)]"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <Button
                type="button"
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInquiryModal(toggleButtonRef.current);
                }}
              >
                {SITE_CONFIG.primaryCta.label}
              </Button>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
