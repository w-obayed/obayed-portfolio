"use client";

import { useEffect, useState } from "react";

export interface ServicesIndexItem {
  id: string;
  number: string;
  title: string;
}

export interface ServicesIndexNavProps {
  items: ServicesIndexItem[];
}

/**
 * Tracks the currently visible service plate in both scroll directions
 * via a single IntersectionObserver and exposes `aria-current="location"`.
 */
export function ServicesIndexNav({ items }: ServicesIndexNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || items.length === 0) {
      return;
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleMap = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }

        const firstVisible = items.find((item) => visibleMap.get(item.id));
        if (firstVisible) {
          setActiveId(firstVisible.id);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: 0.05,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Core services index"
      className="hidden border-t border-[var(--border-hairline)] pt-4 lg:block"
    >
      <ul className="divide-y divide-[var(--border-hairline)]">
        {items.map((item) => {
          const isActive = item.id === activeId;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-baseline justify-between gap-3 py-2.5 text-xs transition-colors ${
                  isActive
                    ? "font-medium text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-1.5 w-1.5 shrink-0 transition-colors ${
                      isActive
                        ? "bg-[var(--accent)]"
                        : "bg-transparent group-hover:bg-[var(--border-strong)]"
                    }`}
                  />
                  <span className="truncate">{item.title}</span>
                </span>
                <span
                  className={`shrink-0 font-mono-tech text-[11px] transition-colors ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                  }`}
                >
                  {item.number}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
