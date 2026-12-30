"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Film,
  Loader2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { ProbabilityRing } from "@/components/analyzer/ProbabilityRing";
import { DemoBadge } from "@/components/ui/EditorialPrimitives";
import { cn, formatPercent } from "@/lib/utils";
import type { SentimentResult } from "@/types/sentiment";

interface ResultPanelProps {
  movieTitle: string;
  reviewText: string;
  result: SentimentResult | null;
  loading: boolean;
  savedToHistory: boolean;
}

export function ResultPanel({
  movieTitle,
  reviewText,
  result,
  loading,
  savedToHistory,
}: ResultPanelProps) {
  const isPositive = result?.sentiment === "positive";
  const accentColor = result
    ? isPositive
      ? "var(--cm-positive)"
      : "var(--cm-negative)"
    : undefined;

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between border transition-colors duration-250",
        !result && "border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]",
        result && isPositive && "border-[var(--cm-positive)]/60 bg-[var(--cm-positive-tint)]",
        result && !isPositive && "border-[var(--cm-negative)]/60 bg-[var(--cm-negative-tint)]"
      )}
    >
      <div
        className="h-[3px] w-full transition-colors duration-250"
        style={{ backgroundColor: accentColor ?? "var(--cm-border-strong)" }}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col items-center justify-center py-20 text-center"
            >
              <Loader2 className="h-8 w-8 animate-spin text-[#EAB54A]" strokeWidth={1.75} />
              <p className="mt-4 font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
                Analyzing review…
              </p>
            </motion.div>
          ) : !result ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 flex-col items-center justify-center py-20 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center border border-[var(--cm-border-strong)] text-[var(--cm-ink-secondary)]">
                <Film className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h2 className="mt-5 font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
                Prediction Result
              </h2>
              <p className="mt-2 max-w-sm text-[15px] text-[var(--cm-ink-secondary)]">
                Enter a movie review and click Analyze Review to view the result.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${result.sentiment}-${result.confidence}-${reviewText.length}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-1 flex-col justify-between gap-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cm-border)] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)]">
                      Prediction Result
                    </h2>
                    {result.source === "mock" && <DemoBadge label="Demo Mode" />}
                  </div>
                  {savedToHistory && (
                    <span className="inline-flex items-center gap-1.5 text-[14px] text-[var(--cm-ink)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--cm-positive)]" />
                      Saved
                    </span>
                  )}
                </div>

                <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[15px] font-medium text-[var(--cm-ink-secondary)]">
                      {movieTitle.trim() || "Untitled Film"}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <span
                        className="font-editorial text-[42px] font-semibold leading-none tracking-[-0.02em] sm:text-[50px]"
                        style={{ color: accentColor }}
                      >
                        {isPositive ? "Positive" : "Negative"}
                      </span>
                      {isPositive ? (
                        <TrendingUp
                          className="h-7 w-7 text-[var(--cm-positive)]"
                          strokeWidth={1.75}
                        />
                      ) : (
                        <TrendingDown
                          className="h-7 w-7 text-[var(--cm-negative)]"
                          strokeWidth={1.75}
                        />
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 self-center sm:self-auto">
                    <ProbabilityRing
                      confidence={result.confidence}
                      sentiment={result.sentiment}
                      size={172}
                      strokeWidth={10}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--cm-border)] pt-5">
                <div className="flex items-center justify-between text-[15px] font-medium text-[var(--cm-ink)]">
                  <span>Confidence Breakdown</span>
                  <span className="tabular-nums text-[var(--cm-ink-secondary)]">100%</span>
                </div>

                <div className="flex h-3 w-full overflow-hidden bg-[var(--cm-surface)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.positiveProbability}%` }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="h-full bg-[var(--cm-positive)]"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.negativeProbability}%` }}
                    transition={{ duration: 0.55, delay: 0.04, ease: "easeOut" }}
                    className="h-full bg-[var(--cm-negative)]"
                  />
                </div>

                <div className="grid grid-cols-2 divide-x divide-[var(--cm-border)] pt-1 tabular-nums">
                  <div className="pr-4">
                    <span className="block text-[14px] font-medium text-[var(--cm-positive)]">
                      Positive
                    </span>
                    <span className="mt-0.5 block font-editorial text-[26px] font-semibold text-[var(--cm-ink)]">
                      {formatPercent(result.positiveProbability)}
                    </span>
                  </div>
                  <div className="pl-4">
                    <span className="block text-[14px] font-medium text-[var(--cm-negative)]">
                      Negative
                    </span>
                    <span className="mt-0.5 block font-editorial text-[26px] font-semibold text-[var(--cm-ink)]">
                      {formatPercent(result.negativeProbability)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--cm-border)] pt-5">
                <span className="block text-[15px] font-medium text-[var(--cm-ink)]">
                  Key Words
                </span>

                {result.influentialWords.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.influentialWords.map((item) => {
                      const pos = item.polarity === "positive";
                      return (
                        <span
                          key={item.word}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-[2px] border px-3 py-1.5 text-[14px]",
                            pos
                              ? "border-[var(--cm-positive)]/45 bg-[var(--cm-surface)] text-[var(--cm-positive)]"
                              : "border-[var(--cm-negative)]/45 bg-[var(--cm-surface)] text-[var(--cm-negative)]"
                          )}
                        >
                          <span className="font-medium">{item.word}</span>
                          <span className="tabular-nums text-[13px] text-[var(--cm-ink-secondary)]">
                            {item.weight > 0 ? "+" : ""}
                            {item.weight.toFixed(2)}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[14px] text-[var(--cm-ink-secondary)]">
                    No standout keywords detected.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
