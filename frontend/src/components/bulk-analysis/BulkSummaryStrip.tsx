"use client";

import React from "react";
import { cn, formatPercent } from "@/lib/utils";

interface BulkSummaryStripProps {
  total: number;
  positive: number;
  negative: number;
  completed: number;
  avgConfidence: number;
}

export function BulkSummaryStrip({
  total,
  positive,
  negative,
  completed,
  avgConfidence,
}: BulkSummaryStripProps) {
  const stats = [
    { label: "Total Reviews", value: total, color: "text-[var(--cm-ink)]" },
    { label: "Positive", value: positive, color: "text-[var(--cm-positive)]" },
    { label: "Negative", value: negative, color: "text-[var(--cm-negative)]" },
    {
      label: "Avg. Confidence",
      value: completed > 0 ? formatPercent(avgConfidence) : "—",
      color: "text-[var(--cm-amber-ink)]",
    },
  ];

  return (
    <div className="grid grid-cols-2 divide-y divide-[var(--cm-border)] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="p-5 odd:border-r odd:border-[var(--cm-border)] lg:odd:border-r-0"
        >
          <span className="block text-[14px] font-medium text-[var(--cm-ink-secondary)]">
            {stat.label}
          </span>
          <span
            className={cn(
              "mt-2 block font-editorial tabular-nums text-[34px] font-semibold leading-none sm:text-[38px]",
              stat.color
            )}
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
