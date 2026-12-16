import type { SpecRow } from "@/data/services";

export interface SpecLedgerColumn {
  id?: string;
  title: string;
  rows: SpecRow[];
}

export interface SpecLedgerProps {
  columns: SpecLedgerColumn[];
  className?: string;
}

export function SpecLedger({ columns, className = "" }: SpecLedgerProps) {
  const isMultiColumn = columns.length > 1;

  return (
    <div
      className={`double-rule-y bg-[var(--bg-surface)] ${className}`}
    >
      <div
        className={
          isMultiColumn
            ? "grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-2 lg:divide-x lg:divide-y-0"
            : "grid grid-cols-1"
        }
      >
        {columns.map((column) => (
          <div key={column.id ?? column.title} className="p-6 md:p-8">
            <h3 className="mb-4 border-b border-[var(--border-hairline)] pb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {column.title}
            </h3>
            <dl className="divide-y divide-[var(--border-hairline)] text-sm">
              {column.rows.map((row) => (
                <div
                  key={`${column.title}-${row.label}`}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <dt className="shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="text-right text-sm font-medium text-[var(--text-primary)]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
