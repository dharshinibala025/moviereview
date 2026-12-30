"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  List,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import { ReviewDetailModal } from "@/components/history/ReviewDetailModal";
import {
  ActionButton,
  DemoBadge,
  EmptyState,
  SectionHeading,
  SentimentMark,
} from "@/components/ui/EditorialPrimitives";
import { useReviews } from "@/context/ReviewContext";
import { exportHistoryToCsv } from "@/lib/csvExport";
import {
  cn,
  formatDateHeading,
  formatPercent,
  formatRelativeDateKey,
  formatShortDate,
  formatTime,
  truncateText,
} from "@/lib/utils";
import { apiConfig } from "@/services/api";
import type { ReviewRecord, SentimentLabel } from "@/types/sentiment";

type ViewMode = "timeline" | "table";
type SortOption = "newest" | "oldest" | "confidence" | "movie";

function HistoryContent() {
  const searchParams = useSearchParams();
  const { reviews, deleteReview, resetDemoData } = useReviews();

  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [search, setSearch] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState<"all" | SentimentLabel>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  const [selectedReview, setSelectedReview] = useState<ReviewRecord | null>(null);

  const pageSize = viewMode === "timeline" ? 6 : 8;

  useEffect(() => {
    const selectedId = searchParams.get("selected");
    if (selectedId) {
      const match = reviews.find((r) => r.id === selectedId);
      if (match) setSelectedReview(match);
    }
  }, [searchParams, reviews]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reviews
      .filter((r) => {
        if (sentimentFilter !== "all" && r.sentiment !== sentimentFilter) return false;
        if (q) {
          return (
            r.movieTitle.toLowerCase().includes(q) ||
            r.reviewText.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "newest") return b.analyzedAt.localeCompare(a.analyzedAt);
        if (sortBy === "oldest") return a.analyzedAt.localeCompare(b.analyzedAt);
        if (sortBy === "confidence") return b.confidence - a.confidence;
        return a.movieTitle.localeCompare(b.movieTitle);
      });
  }, [reviews, search, sentimentFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const groupedByDate = useMemo(() => {
    const groups = new Map<string, ReviewRecord[]>();
    for (const review of paged) {
      const key = formatRelativeDateKey(review.analyzedAt);
      const bucket = groups.get(key) ?? [];
      bucket.push(review);
      groups.set(key, bucket);
    }
    return Array.from(groups.entries());
  }, [paged]);

  const handleFilterChange = (next: "all" | SentimentLabel) => {
    setSentimentFilter(next);
    setPage(1);
  };

  return (
    <div className="cm-container space-y-6 py-8 sm:py-10">
      <SectionHeading
        asPage
        title="Review History"
        badge={apiConfig.useMock ? <DemoBadge label="Demo Mode" /> : undefined}
        action={
          <>
            <ActionButton
              variant="outline"
              size="sm"
              onClick={() => exportHistoryToCsv(filtered)}
              disabled={filtered.length === 0}
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </ActionButton>
            {reviews.length === 0 && (
              <ActionButton variant="amber" size="sm" onClick={resetDemoData}>
                <RotateCcw className="h-4 w-4" />
                <span>Restore Demo Data</span>
              </ActionButton>
            )}
          </>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-[var(--cm-border)] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--cm-ink-secondary)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search movie or review…"
              className="w-full rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] py-2.5 pr-3 pl-10 text-[15px] text-[var(--cm-ink)] placeholder:text-[var(--cm-ink-secondary)]/80 focus:border-[#EAB54A] focus:outline-none"
            />
          </div>

          <div className="inline-flex border border-[var(--cm-border-strong)] p-0.5 text-[14px]">
            {(["all", "positive", "negative"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleFilterChange(opt)}
                className={cn(
                  "cursor-pointer px-3.5 py-1.5 font-medium capitalize transition-colors",
                  sentimentFilter === opt
                    ? "bg-[#EAB54A] text-[#151719]"
                    : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
                )}
              >
                {opt}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort review history"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] px-3.5 py-2.5 text-[14px] text-[var(--cm-ink)] focus:border-[#EAB54A] focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="confidence">Highest confidence</option>
            <option value="movie">Movie name (A–Z)</option>
          </select>
        </div>

        <div className="inline-flex self-start border border-[var(--cm-border-strong)] p-0.5 text-[14px] lg:self-auto">
          <button
            type="button"
            onClick={() => {
              setViewMode("table");
              setPage(1);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-medium transition-colors",
              viewMode === "table"
                ? "bg-[#EAB54A] text-[#151719]"
                : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
            )}
          >
            <List className="h-4 w-4" />
            <span>Table</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode("timeline");
              setPage(1);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 font-medium transition-colors",
              viewMode === "timeline"
                ? "bg-[#EAB54A] text-[#151719]"
                : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
            )}
          >
            <Clock className="h-4 w-4" />
            <span>Timeline</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-[14px] text-[var(--cm-ink-secondary)] tabular-nums">
        <span>
          Showing {paged.length} of {filtered.length} reviews
        </span>
        <span>
          Page {safePage} of {totalPages}
        </span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-9 w-9" strokeWidth={1.4} />}
          title="No Matching Reviews"
          description="Try clearing your search or sentiment filter."
          action={
            <ActionButton
              variant="outline"
              onClick={() => {
                setSearch("");
                setSentimentFilter("all");
                setPage(1);
              }}
            >
              Reset Filters
            </ActionButton>
          }
        />
      ) : viewMode === "table" ? (
        <div className="overflow-x-auto border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--cm-border)] bg-[var(--cm-surface-sunken)] text-[14px] font-medium text-[var(--cm-ink)]">
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Movie Name</th>
                <th className="px-5 py-3.5">Movie Review</th>
                <th className="px-5 py-3.5">Sentiment</th>
                <th className="px-5 py-3.5 text-right">Confidence</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--cm-border)]">
              {paged.map((review) => (
                <tr
                  key={review.id}
                  className="transition-colors hover:bg-[var(--cm-surface)]"
                >
                  <td className="whitespace-nowrap px-5 py-4 tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                    <div>{formatShortDate(review.analyzedAt)}</div>
                    <div className="text-[13px]">{formatTime(review.analyzedAt)}</div>
                  </td>
                  <td className="px-5 py-4 text-[15px] font-medium text-[var(--cm-ink)]">
                    <button
                      type="button"
                      onClick={() => setSelectedReview(review)}
                      className="cursor-pointer text-left hover:text-[var(--cm-amber-ink)]"
                    >
                      {review.movieTitle}
                    </button>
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
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedReview(review)}
                        className="cursor-pointer rounded-[2px] border border-[var(--cm-border-strong)] px-3 py-1.5 text-[14px] font-medium text-[var(--cm-ink)] transition-colors hover:border-[#EAB54A]"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteReview(review.id)}
                        aria-label={`Delete review for ${review.movieTitle}`}
                        className="cursor-pointer rounded-[2px] border border-[var(--cm-border)] p-2 text-[var(--cm-ink-secondary)] transition-colors hover:border-[var(--cm-negative)] hover:text-[var(--cm-negative)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByDate.map(([dateKey, entries]) => (
            <section key={dateKey} className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cm-border)] pb-2">
                <h2 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)]">
                  {formatDateHeading(entries[0].analyzedAt)}
                </h2>
                <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                  {entries.length} {entries.length === 1 ? "review" : "reviews"}
                </span>
              </div>

              <div className="divide-y divide-[var(--cm-border)] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]">
                {entries.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--cm-surface)] sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedReview(review)}
                          className="cursor-pointer text-left text-[17px] font-medium text-[var(--cm-ink)] hover:text-[var(--cm-amber-ink)]"
                        >
                          {review.movieTitle}
                        </button>
                        <span className="tabular-nums text-[13px] text-[var(--cm-ink-secondary)]">
                          {formatTime(review.analyzedAt)}
                        </span>
                      </div>

                      <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--cm-ink-secondary)]">
                        {truncateText(review.reviewText, 190)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                      <SentimentMark
                        sentiment={review.sentiment}
                        confidence={review.confidence}
                      />

                      <div className="flex items-center gap-2">
                        <ActionButton
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedReview(review)}
                        >
                          View
                        </ActionButton>
                        <button
                          type="button"
                          onClick={() => deleteReview(review.id)}
                          aria-label={`Delete review for ${review.movieTitle}`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--cm-border)] text-[var(--cm-ink-secondary)] transition-colors hover:border-[var(--cm-negative)] hover:text-[var(--cm-negative)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[var(--cm-border)] pt-5">
          <ActionButton
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </ActionButton>
          <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
            Page {safePage} of {totalPages}
          </span>
          <ActionButton
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </ActionButton>
        </div>
      )}

      <ReviewDetailModal
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        onDelete={deleteReview}
      />
    </div>
  );
}

export default function HistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="cm-container py-12 text-[15px] text-[var(--cm-ink-secondary)]">
          Loading review history…
        </div>
      }
    >
      <HistoryContent />
    </Suspense>
  );
}
