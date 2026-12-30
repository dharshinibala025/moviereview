"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReviews } from "@/context/ReviewContext";
import { formatPercent, formatShortDate, truncateText } from "@/lib/utils";
import { SectionHeading, SentimentMark } from "@/components/ui/EditorialPrimitives";

export function RecentFilmStrip() {
  const { reviews } = useReviews();
  const recent = reviews.slice(0, 6);

  return (
    <section aria-label="Recent reviews" className="space-y-6">
      <SectionHeading
        title="Recent Reviews"
        action={
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--cm-ink)] transition-colors hover:text-[var(--cm-amber-ink)]"
          >
            <span>View All</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        }
      />

      <div className="overflow-x-auto border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--cm-border)] bg-[var(--cm-surface-sunken)] text-[14px] font-medium text-[var(--cm-ink)]">
              <th className="px-5 py-3.5">Movie</th>
              <th className="px-5 py-3.5">Review</th>
              <th className="px-5 py-3.5">Sentiment</th>
              <th className="px-5 py-3.5 text-right">Confidence</th>
              <th className="px-5 py-3.5 text-right">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--cm-border)]">
            {recent.length > 0 ? (
              recent.map((review) => (
                <tr
                  key={review.id}
                  className="transition-colors hover:bg-[var(--cm-surface)]"
                >
                  <td className="px-5 py-4 text-[15px] font-medium text-[var(--cm-ink)] whitespace-nowrap">
                    <Link
                      href={`/history?selected=${encodeURIComponent(review.id)}`}
                      className="transition-colors hover:text-[var(--cm-amber-ink)]"
                    >
                      {review.movieTitle}
                    </Link>
                  </td>
                  <td className="max-w-md px-5 py-4 text-[14px] leading-relaxed text-[var(--cm-ink-secondary)] sm:text-[15px]">
                    {truncateText(review.reviewText, 100)}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <SentimentMark sentiment={review.sentiment} />
                  </td>
                  <td className="px-5 py-4 text-right tabular-nums text-[15px] font-medium text-[var(--cm-ink)] whitespace-nowrap">
                    {formatPercent(review.confidence)}
                  </td>
                  <td className="px-5 py-4 text-right tabular-nums text-[14px] text-[var(--cm-ink-secondary)] whitespace-nowrap">
                    {formatShortDate(review.analyzedAt)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center text-[15px] text-[var(--cm-ink-secondary)]"
                >
                  No reviews analyzed yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
