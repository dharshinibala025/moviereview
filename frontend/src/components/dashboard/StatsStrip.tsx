"use client";

import React from "react";
import { motion } from "framer-motion";
import { MOCK_MODEL_METRICS } from "@/data/mockMetrics";
import { useReviews } from "@/context/ReviewContext";
import { formatPercent } from "@/lib/utils";

export function StatsStrip() {
  const { stats } = useReviews();

  const items = [
    {
      label: "Total Reviews",
      value: stats.total.toLocaleString(),
      detail: `${stats.avgConfidence.toFixed(1)}% avg. confidence`,
      accentClass: "text-[var(--cm-ink)]",
    },
    {
      label: "Positive Reviews",
      value: stats.positive.toLocaleString(),
      detail: `${formatPercent(stats.positiveRate)} of total`,
      accentClass: "text-[var(--cm-positive)]",
    },
    {
      label: "Negative Reviews",
      value: stats.negative.toLocaleString(),
      detail: `${formatPercent(stats.negativeRate)} of total`,
      accentClass: "text-[var(--cm-negative)]",
    },
    {
      label: "Model Accuracy",
      value: formatPercent(MOCK_MODEL_METRICS.accuracy),
      detail: "Demo evaluation",
      accentClass: "text-[var(--cm-amber-ink)]",
    },
  ];

  return (
    <section
      aria-label="Key metrics"
      className="border-b border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]"
    >
      <div className="cm-container">
        <div className="grid grid-cols-2 divide-y divide-[var(--cm-border)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {items.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="flex flex-col items-start justify-between py-6 pr-4 odd:border-r odd:border-[var(--cm-border)] lg:px-7 lg:first:pl-0 lg:last:pr-0 lg:odd:border-r-0"
            >
              <span className="text-[14px] font-medium text-[var(--cm-ink-secondary)] sm:text-[15px]">
                {item.label}
              </span>
              <span
                className={`mt-2.5 font-editorial tabular-nums text-[34px] font-semibold leading-none tracking-[-0.02em] sm:text-[40px] ${item.accentClass}`}
              >
                {item.value}
              </span>
              <span className="mt-2 text-[14px] text-[var(--cm-ink-secondary)]">
                {item.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
