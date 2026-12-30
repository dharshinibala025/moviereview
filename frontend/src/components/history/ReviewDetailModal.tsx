"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import {
  ActionButton,
  DemoBadge,
  SentimentMark,
} from "@/components/ui/EditorialPrimitives";
import { cn, formatDateHeading, formatPercent, formatTime } from "@/lib/utils";
import type { ReviewRecord } from "@/types/sentiment";

interface ReviewDetailModalProps {
  review: ReviewRecord | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export function ReviewDetailModal({
  review,
  onClose,
  onDelete,
}: ReviewDetailModalProps) {
  useEffect(() => {
    if (!review) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [review, onClose]);

  return (
    <AnimatePresence>
      {review && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Review details for ${review.movieTitle}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#151719]/70"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 38 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--cm-border-strong)] bg-[var(--cm-surface)]"
          >
            <div
              className="h-[3px] w-full shrink-0"
              style={{
                backgroundColor:
                  review.sentiment === "positive"
                    ? "var(--cm-positive)"
                    : "var(--cm-negative)",
              }}
            />

            <div className="flex items-start justify-between border-b border-[var(--cm-border)] px-6 py-5 sm:px-8">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-editorial text-[24px] font-medium text-[var(--cm-ink)] sm:text-[26px]">
                    {review.movieTitle}
                  </h2>
                  {review.source === "mock" && <DemoBadge label="Demo Mode" />}
                </div>
                <p className="text-[14px] text-[var(--cm-ink-secondary)]">
                  {formatDateHeading(review.analyzedAt)} · {formatTime(review.analyzedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close review details"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--cm-border-strong)] text-[var(--cm-ink)] transition-colors hover:border-[#EAB54A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-6 px-6 py-6 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--cm-border)] pb-5">
                <div>
                  <span className="block text-[14px] text-[var(--cm-ink-secondary)]">
                    Sentiment
                  </span>
                  <div className="mt-1.5">
                    <SentimentMark sentiment={review.sentiment} size="md" />
                  </div>
                </div>
                <div className="text-right">
                  <span className="block text-[14px] text-[var(--cm-ink-secondary)]">
                    Confidence Score
                  </span>
                  <p className="font-editorial tabular-nums text-[34px] font-semibold leading-none text-[var(--cm-ink)]">
                    {formatPercent(review.confidence)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[15px] font-medium text-[var(--cm-ink)]">
                  Movie Review
                </p>
                <p className="mt-2.5 border-l-2 border-[#EAB54A] pl-4 text-[16px] leading-relaxed text-[var(--cm-ink)]">
                  {review.reviewText}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-[var(--cm-border)] pt-5">
                <p className="text-[15px] font-medium text-[var(--cm-ink)]">
                  Confidence Breakdown
                </p>
                <div className="flex h-2.5 w-full overflow-hidden bg-[var(--cm-surface-sunken)]">
                  <div
                    className="h-full bg-[var(--cm-positive)]"
                    style={{ width: `${review.positiveProbability}%` }}
                  />
                  <div
                    className="h-full bg-[var(--cm-negative)]"
                    style={{ width: `${review.negativeProbability}%` }}
                  />
                </div>
                <div className="flex justify-between text-[14px] font-medium tabular-nums">
                  <span className="text-[var(--cm-positive)]">
                    Positive: {formatPercent(review.positiveProbability)}
                  </span>
                  <span className="text-[var(--cm-negative)]">
                    Negative: {formatPercent(review.negativeProbability)}
                  </span>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--cm-border)] pt-5">
                <p className="text-[15px] font-medium text-[var(--cm-ink)]">
                  Key Words
                </p>
                {review.influentialWords.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {review.influentialWords.map((item) => (
                      <span
                        key={item.word}
                        className={cn(
                          "rounded-[2px] border px-3 py-1 text-[14px]",
                          item.polarity === "positive"
                            ? "border-[var(--cm-positive)]/45 text-[var(--cm-positive)]"
                            : "border-[var(--cm-negative)]/45 text-[var(--cm-negative)]"
                        )}
                      >
                        {item.word}{" "}
                        <span className="tabular-nums text-[var(--cm-ink-secondary)]">
                          ({item.weight > 0 ? "+" : ""}
                          {item.weight.toFixed(2)})
                        </span>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-[14px] text-[var(--cm-ink-secondary)]">
                    No standout keywords recorded.
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--cm-border)] px-6 py-4 sm:px-8">
              <ActionButton
                variant="danger"
                size="sm"
                onClick={() => {
                  onDelete(review.id);
                  onClose();
                }}
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </ActionButton>
              <ActionButton variant="outline" size="sm" onClick={onClose}>
                Close
              </ActionButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
