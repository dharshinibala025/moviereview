"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, RotateCcw } from "lucide-react";
import { ResultPanel } from "@/components/analyzer/ResultPanel";
import {
  ActionButton,
  DemoBadge,
  SectionHeading,
} from "@/components/ui/EditorialPrimitives";
import { useReviews } from "@/context/ReviewContext";
import { EXAMPLE_REVIEWS } from "@/data/mockReviews";
import { useSentiment } from "@/hooks/useSentiment";
import { cn } from "@/lib/utils";
import { apiConfig } from "@/services/api";

const MAX_CHARS = 2500;

export default function AnalyzerPage() {
  const { addReview, preferences } = useReviews();
  const { result, loading, error, analyze, reset, setError } = useSentiment();

  const [movieTitle, setMovieTitle] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [savedToHistory, setSavedToHistory] = useState(false);

  const wordCount = useMemo(() => {
    const trimmed = reviewText.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [reviewText]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToHistory(false);
    const prediction = await analyze({ movieTitle, reviewText });
    if (prediction && preferences.autoSaveToHistory) {
      addReview(movieTitle || "Untitled Film", reviewText, prediction);
      setSavedToHistory(true);
    }
  };

  const handlePreset = (preset: (typeof EXAMPLE_REVIEWS)[number]) => {
    setMovieTitle(preset.movieTitle);
    setReviewText(preset.reviewText);
    setError(null);
    setSavedToHistory(false);
  };

  const handleReset = () => {
    setMovieTitle("");
    setReviewText("");
    setSavedToHistory(false);
    reset();
  };

  return (
    <div className="cm-container space-y-8 py-8 sm:py-10">
      <SectionHeading
        asPage
        title="Review Analyzer"
        badge={apiConfig.useMock ? <DemoBadge label="Demo Mode" /> : undefined}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <form
          onSubmit={handleAnalyze}
          className="flex flex-col justify-between space-y-6 lg:col-span-6"
          noValidate
        >
          <div className="space-y-6">
            <div>
              <label
                htmlFor="movie-title"
                className="block text-[15px] font-medium text-[var(--cm-ink)] sm:text-[16px]"
              >
                Movie Name
              </label>
              <input
                id="movie-title"
                type="text"
                value={movieTitle}
                onChange={(e) => setMovieTitle(e.target.value)}
                placeholder="Enter movie name"
                maxLength={120}
                className="mt-2 w-full rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] px-4 py-3 text-[16px] text-[var(--cm-ink)] placeholder:text-[var(--cm-ink-secondary)]/80 focus:border-[#EAB54A] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="review-text"
                  className="block text-[15px] font-medium text-[var(--cm-ink)] sm:text-[16px]"
                >
                  Movie Review
                </label>
                <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                  {wordCount} {wordCount === 1 ? "word" : "words"} ·{" "}
                  <span
                    className={cn(
                      reviewText.length > MAX_CHARS * 0.9 && "text-[var(--cm-negative)]"
                    )}
                  >
                    {reviewText.length}
                  </span>{" "}
                  / {MAX_CHARS}
                </span>
              </div>

              <textarea
                id="review-text"
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value.slice(0, MAX_CHARS));
                  if (error) setError(null);
                }}
                rows={9}
                placeholder="Write or paste a movie review here..."
                className="mt-2 w-full resize-y rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] p-4 text-[16px] leading-relaxed text-[var(--cm-ink)] placeholder:text-[var(--cm-ink-secondary)]/80 focus:border-[#EAB54A] focus:outline-none"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border-l-2 border-[var(--cm-negative)] bg-[var(--cm-negative-tint)] px-4 py-3 text-[14px] text-[var(--cm-negative)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cm-border)] pb-6">
              <div className="flex flex-wrap items-center gap-3">
                <ActionButton
                  type="submit"
                  variant="amber"
                  size="lg"
                  disabled={loading}
                >
                  <span>{loading ? "Analyzing…" : "Analyze Review"}</span>
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </ActionButton>
                <ActionButton
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleReset}
                  disabled={loading && !reviewText}
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Clear</span>
                </ActionButton>
              </div>
              <span className="text-[14px] text-[var(--cm-ink-secondary)]">
                {preferences.autoSaveToHistory ? "Auto-save on" : "Auto-save off"}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[15px] font-medium text-[var(--cm-ink)]">
              Sample Reviews
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {EXAMPLE_REVIEWS.map((preset) => (
                <button
                  key={preset.movieTitle}
                  type="button"
                  onClick={() => handlePreset(preset)}
                  className="cursor-pointer rounded-[2px] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] p-3.5 text-left transition-colors hover:border-[#EAB54A]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-medium text-[var(--cm-ink)]">
                      {preset.movieTitle}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        preset.tone === "positive" && "bg-[var(--cm-positive)]",
                        preset.tone === "negative" && "bg-[var(--cm-negative)]",
                        preset.tone === "mixed" && "bg-[#EAB54A]"
                      )}
                    />
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--cm-ink-secondary)]">
                    {preset.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="lg:col-span-6">
          <ResultPanel
            movieTitle={movieTitle}
            reviewText={reviewText}
            result={result}
            loading={loading}
            savedToHistory={savedToHistory}
          />
        </div>
      </div>
    </div>
  );
}
