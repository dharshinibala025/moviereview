"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useReviews } from "@/context/ReviewContext";
import { formatPercent } from "@/lib/utils";

export function SentimentBalanceBars() {
  const { reviews, stats } = useReviews();

  const metrics = useMemo(() => {
    const pos = reviews.filter((r) => r.sentiment === "positive");
    const neg = reviews.filter((r) => r.sentiment === "negative");
    const posAvgConf =
      pos.length > 0 ? pos.reduce((s, r) => s + r.confidence, 0) / pos.length : 0;
    const negAvgConf =
      neg.length > 0 ? neg.reduce((s, r) => s + r.confidence, 0) / neg.length : 0;
    const highConf = reviews.filter((r) => r.confidence >= 85).length;
    const highConfShare = stats.total > 0 ? (highConf / stats.total) * 100 : 0;
    const borderline = reviews.filter((r) => r.confidence < 70).length;

    return { posAvgConf, negAvgConf, highConf, highConfShare, borderline };
  }, [reviews, stats.total]);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Sentiment Balance
        </h3>
        <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
          {stats.total} reviews
        </span>
      </div>

      <div className="my-6 space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between text-[14px] font-medium">
            <span className="text-[var(--cm-positive)]">
              Positive {formatPercent(stats.positiveRate)}
            </span>
            <span className="text-[var(--cm-negative)]">
              Negative {formatPercent(stats.negativeRate)}
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden bg-[var(--cm-surface-sunken)]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stats.positiveRate}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-[var(--cm-positive)]"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stats.negativeRate}%` }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="h-full bg-[var(--cm-negative)]"
            />
          </div>
        </div>

        <div className="space-y-2 border-t border-[var(--cm-border)] pt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[15px] font-medium text-[var(--cm-ink)]">
              Positive Reviews
            </span>
            <span className="tabular-nums font-editorial text-[26px] font-semibold text-[var(--cm-positive)]">
              {stats.positive}
            </span>
          </div>
          <div className="h-2 w-full bg-[var(--cm-surface-sunken)]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metrics.posAvgConf}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-[var(--cm-positive)]"
            />
          </div>
          <div className="flex justify-between text-[14px] text-[var(--cm-ink-secondary)] tabular-nums">
            <span>Average confidence</span>
            <span>{formatPercent(metrics.posAvgConf)}</span>
          </div>
        </div>

        <div className="space-y-2 border-t border-[var(--cm-border)] pt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[15px] font-medium text-[var(--cm-ink)]">
              Negative Reviews
            </span>
            <span className="tabular-nums font-editorial text-[26px] font-semibold text-[var(--cm-negative)]">
              {stats.negative}
            </span>
          </div>
          <div className="h-2 w-full bg-[var(--cm-surface-sunken)]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metrics.negAvgConf}%` }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="h-full bg-[var(--cm-negative)]"
            />
          </div>
          <div className="flex justify-between text-[14px] text-[var(--cm-ink-secondary)] tabular-nums">
            <span>Average confidence</span>
            <span>{formatPercent(metrics.negAvgConf)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-[var(--cm-border)] border-t border-[var(--cm-border)] pt-3.5 text-[14px]">
        <div className="pr-4">
          <span className="block text-[var(--cm-ink-secondary)]">High Confidence (≥85%)</span>
          <span className="mt-1 block tabular-nums font-medium text-[var(--cm-ink)]">
            {metrics.highConf} ({formatPercent(metrics.highConfShare, 0)})
          </span>
        </div>
        <div className="pl-4">
          <span className="block text-[var(--cm-ink-secondary)]">Mixed (&lt;70%)</span>
          <span className="mt-1 block tabular-nums font-medium text-[var(--cm-ink)]">
            {metrics.borderline} reviews
          </span>
        </div>
      </div>
    </div>
  );
}
