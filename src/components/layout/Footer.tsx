import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { OpenInquiryButton } from "@/components/sections/inquiry/OpenInquiryButton";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="double-rule-top bg-[var(--bg-surface)]">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-hairline)] pb-12 md:grid-cols-12 md:gap-12">
          {/* Brand & Positioning */}
          <div className="space-y-4 md:col-span-4">
            <Link
              href="/#top"
              className="inline-block font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {SITE_CONFIG.agencyName}
            </Link>
            <p className="max-w-xs text-sm leading-[1.65] text-[var(--text-secondary)]">
              {SITE_CONFIG.footerDescription}
            </p>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {SITE_CONFIG.additionalPositioning}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3 md:col-span-2">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Services
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {SITE_CONFIG.serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="inline-block py-0.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Projects — Direct Live Links */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Selected Projects
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-0.5 transition-colors hover:text-[var(--text-primary)]"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            © {currentYear} {SITE_CONFIG.agencyName}. All rights reserved.
          </p>

          <OpenInquiryButton variant="secondary" size="sm">
            {SITE_CONFIG.primaryCta.label} →
          </OpenInquiryButton>
        </div>
      </Container>
    </footer>
  );
}
