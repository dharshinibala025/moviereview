"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpDown,
  BookmarkPlus,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Play,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { BulkSummaryStrip } from "@/components/bulk-analysis/BulkSummaryStrip";
import {
  ActionButton,
  DemoBadge,
  EmptyState,
  SectionHeading,
  SentimentMark,
} from "@/components/ui/EditorialPrimitives";
import { useReviews } from "@/context/ReviewContext";
import {
  exportBulkResultsToCsv,
  generateSampleBulkCsv,
  triggerCsvDownload,
} from "@/lib/csvExport";
import { cn, formatPercent, generateId, parseCsvLine, truncateText } from "@/lib/utils";
import { apiConfig } from "@/services/api";
import { analyzeReview } from "@/services/sentimentService";
import type { BulkAnalysisItem, SentimentLabel } from "@/types/sentiment";

type SortKey = "movie" | "sentiment" | "confidence";

export default function BulkAnalysisPage() {
  const { addBulkReviews } = useReviews();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [items, setItems] = useState<BulkAnalysisItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [savedBatch, setSavedBatch] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterSentiment, setFilterSentiment] = useState<"all" | SentimentLabel>("all");
  const [sortKey, setSortKey] = useState<SortKey>("confidence");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const parseCsvText = (raw: string, name: string) => {
    setError(null);
    setSavedBatch(false);

    const lines = raw
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      setError("CSV file must include a header row and at least one review row.");
      return;
    }

    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    const reviewIdx = headers.findIndex((h) =>
      ["review", "review_text", "text", "comment", "body", "content"].includes(h)
    );
    const titleIdx = headers.findIndex((h) =>
      ["movie_title", "movie", "title", "film", "name"].includes(h)
    );

    if (reviewIdx === -1) {
      setError(
        'Missing review column. Include a header named "review_text" or "review".'
      );
      return;
    }

    const parsed: BulkAnalysisItem[] = [];
    for (let i = 1; i < lines.length; i++) {
      const cells = parseCsvLine(lines[i]);
      const reviewText = (cells[reviewIdx] ?? "").trim();
      if (!reviewText) continue;
      const movieTitle =
        titleIdx !== -1 && cells[titleIdx]?.trim()
          ? cells[titleIdx].trim()
          : `Film Entry ${i}`;
      parsed.push({
        id: generateId("row"),
        movieTitle,
        reviewText,
        status: "pending",
      });
    }

    if (parsed.length === 0) {
      setError("No valid review rows were found in this CSV file.");
      return;
    }

    setFileName(name);
    setItems(parsed);
    setUploadProgress(100);
  };

  const handleFile = (file: File) => {
    if (!file.name.toLowerCase().endsWith(".csv") && file.type !== "text/csv") {
      setError("Please upload a valid .csv file.");
      return;
    }
    setUploadProgress(20);
    const reader = new FileReader();
    reader.onprogress = (ev) => {
      if (ev.lengthComputable) {
        setUploadProgress(Math.min(90, Math.round((ev.loaded / ev.total) * 90)));
      }
    };
    reader.onload = () => {
      parseCsvText(String(reader.result ?? ""), file.name);
    };
    reader.onerror = () => {
      setError("Failed to read the uploaded file. Please try again.");
      setUploadProgress(0);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) handleFile(dropped);
  };

  const handleLoadSample = () => {
    const sample = generateSampleBulkCsv();
    parseCsvText(sample, "sample-reviews.csv");
  };

  const handleDownloadTemplate = () => {
    triggerCsvDownload("cinemood-template.csv", generateSampleBulkCsv());
  };

  const handleAnalyzeAll = async () => {
    if (items.length === 0 || analyzing) return;
    setAnalyzing(true);
    setSavedBatch(false);
    setError(null);

    const updated = [...items];
    for (let i = 0; i < updated.length; i++) {
      updated[i] = { ...updated[i], status: "processing" };
      setItems([...updated]);

      try {
        const res = await analyzeReview({
          movieTitle: updated[i].movieTitle,
          reviewText: updated[i].reviewText,
        });
        updated[i] = { ...updated[i], status: "done", result: res };
      } catch (err) {
        updated[i] = {
          ...updated[i],
          status: "error",
          error: err instanceof Error ? err.message : "Analysis failed",
        };
      }
      setItems([...updated]);
    }
    setAnalyzing(false);
  };

  const handleSaveBatch = () => {
    const completed = items.filter((item) => item.status === "done" && item.result);
    if (completed.length === 0) return;
    addBulkReviews(
      completed.map((c) => ({
        movieTitle: c.movieTitle,
        reviewText: c.reviewText,
        result: c.result!,
      })),
      generateId("batch")
    );
    setSavedBatch(true);
  };

  const handleClear = () => {
    setItems([]);
    setFileName(null);
    setUploadProgress(0);
    setError(null);
    setSavedBatch(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "movie" ? "asc" : "desc");
    }
  };

  const summary = useMemo(() => {
    const completed = items.filter((i) => i.status === "done" && i.result);
    const positive = completed.filter((i) => i.result?.sentiment === "positive").length;
    const negative = completed.length - positive;
    const avgConfidence =
      completed.length > 0
        ? completed.reduce((acc, i) => acc + (i.result?.confidence ?? 0), 0) /
          completed.length
        : 0;
    const progress =
      items.length > 0 ? Math.round((completed.length / items.length) * 100) : 0;
    return {
      total: items.length,
      completed: completed.length,
      positive,
      negative,
      avgConfidence,
      progress,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items
      .filter((item) => {
        if (filterSentiment !== "all") {
          if (item.result?.sentiment !== filterSentiment) return false;
        }
        if (q) {
          return (
            item.movieTitle.toLowerCase().includes(q) ||
            item.reviewText.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const mult = sortDir === "asc" ? 1 : -1;
        if (sortKey === "movie") {
          return a.movieTitle.localeCompare(b.movieTitle) * mult;
        }
        if (sortKey === "sentiment") {
          const sa = a.result?.sentiment ?? "zzz";
          const sb = b.result?.sentiment ?? "zzz";
          return sa.localeCompare(sb) * mult;
        }
        const ca = a.result?.confidence ?? -1;
        const cb = b.result?.confidence ?? -1;
        return (ca - cb) * mult;
      });
  }, [items, searchQuery, filterSentiment, sortKey, sortDir]);

  return (
    <div className="cm-container space-y-8 py-8 sm:py-10">
      <SectionHeading
        asPage
        title="Bulk Analysis"
        badge={apiConfig.useMock ? <DemoBadge label="Demo Mode" /> : undefined}
        action={
          <>
            <ActionButton variant="outline" size="sm" onClick={handleDownloadTemplate}>
              <Download className="h-4 w-4" />
              <span>Template CSV</span>
            </ActionButton>
            <ActionButton variant="primary" size="sm" onClick={handleLoadSample}>
              <FileSpreadsheet className="h-4 w-4" />
              <span>Load Sample</span>
            </ActionButton>
          </>
        }
      />

      {/* Upload CSV */}
      <section className="space-y-4">
        <h2 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Upload CSV
        </h2>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-start justify-between gap-6 border border-dashed p-6 transition-colors sm:flex-row sm:items-center sm:p-8",
            dragging
              ? "border-[#EAB54A] bg-[var(--cm-amber-tint)]"
              : "border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)]"
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            aria-label="Upload CSV file of movie reviews"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />

          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[var(--cm-border-strong)] bg-[var(--cm-surface)] text-[var(--cm-ink)]">
              <Upload className="h-5 w-5" strokeWidth={1.7} />
            </div>
            <div>
              <p className="text-[16px] font-medium text-[var(--cm-ink)]">
                {fileName ? fileName : "Drop a CSV file here or browse"}
              </p>
              <p className="mt-1 text-[14px] text-[var(--cm-ink-secondary)]">
                Required column: <code className="font-mono text-[var(--cm-ink)]">review_text</code>. Optional: <code className="font-mono text-[var(--cm-ink)]">movie_title</code>.
              </p>
              {uploadProgress > 0 && (
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-1.5 w-48 bg-[var(--cm-border)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="h-full bg-[#EAB54A]"
                    />
                  </div>
                  <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                    {items.length} rows loaded
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <ActionButton
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={analyzing}
            >
              Choose CSV
            </ActionButton>
            {items.length > 0 && (
              <ActionButton
                variant="ghost"
                onClick={handleClear}
                disabled={analyzing}
                aria-label="Clear uploaded file"
              >
                <Trash2 className="h-4 w-4" />
              </ActionButton>
            )}
          </div>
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
      </section>

      {items.length === 0 ? (
        <EmptyState
          icon={<FileSpreadsheet className="h-10 w-10" strokeWidth={1.4} />}
          title="File Preview"
          description="Upload a CSV file or load the sample batch to preview rows."
          action={
            <ActionButton variant="amber" onClick={handleLoadSample}>
              Load Sample Reviews
            </ActionButton>
          }
        />
      ) : (
        <div className="space-y-8">
          {/* File Preview & Actions */}
          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-4 border-y border-[var(--cm-border)] py-5 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <h2 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
                  {summary.completed > 0 ? "Analysis Results" : "File Preview"}
                </h2>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-60 max-w-full bg-[var(--cm-surface-sunken)]">
                    <motion.div
                      animate={{ width: `${summary.progress}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-[var(--cm-positive)]"
                    />
                  </div>
                  <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                    {summary.completed} / {summary.total} ({summary.progress}%)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <ActionButton
                  variant="amber"
                  onClick={handleAnalyzeAll}
                  disabled={analyzing || summary.completed === summary.total}
                >
                  <Play className="h-4 w-4" />
                  <span>
                    {analyzing
                      ? `Analyzing ${summary.completed + 1} / ${summary.total}…`
                      : summary.completed === summary.total
                      ? "Completed"
                      : "Analyze All"}
                  </span>
                </ActionButton>

                <ActionButton
                  variant="outline"
                  onClick={handleSaveBatch}
                  disabled={summary.completed === 0 || savedBatch}
                >
                  {savedBatch ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[var(--cm-positive)]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-4 w-4" />
                      <span>Save to History</span>
                    </>
                  )}
                </ActionButton>

                <ActionButton
                  variant="primary"
                  onClick={() => exportBulkResultsToCsv(items)}
                  disabled={summary.completed === 0}
                >
                  <Download className="h-4 w-4" />
                  <span>Export CSV</span>
                </ActionButton>
              </div>
            </div>

            <BulkSummaryStrip
              total={summary.total}
              positive={summary.positive}
              negative={summary.negative}
              completed={summary.completed}
              avgConfidence={summary.avgConfidence}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative max-w-sm flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--cm-ink-secondary)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search movie or review…"
                  className="w-full rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] py-2.5 pr-3 pl-10 text-[15px] text-[var(--cm-ink)] placeholder:text-[var(--cm-ink-secondary)]/80 focus:border-[#EAB54A] focus:outline-none"
                />
              </div>

              <div className="flex items-center border border-[var(--cm-border-strong)] p-0.5 text-[14px]">
                {(["all", "positive", "negative"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilterSentiment(option)}
                    className={cn(
                      "cursor-pointer px-3.5 py-1.5 font-medium capitalize transition-colors",
                      filterSentiment === option
                        ? "bg-[#EAB54A] text-[#151719]"
                        : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--cm-border)] bg-[var(--cm-surface-sunken)] text-[14px] font-medium text-[var(--cm-ink)]">
                    <th className="w-14 px-4 py-3.5">#</th>
                    <th className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("movie")}
                        className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[var(--cm-amber-ink)]"
                      >
                        Movie Name
                        <ArrowUpDown className="h-3.5 w-3.5" />
                      </button>
                    </th>
                    <th className="px-4 py-3.5">Movie Review</th>
                    <th className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleSort("sentiment")}
                        className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[var(--cm-amber-ink)]"
                      >
                        Sentiment
                        <ArrowUpDown className="h-3.5 w-3.5" />
                      </button>
                    </th>
                    <th className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => toggleSort("confidence")}
                        className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[var(--cm-amber-ink)]"
                      >
                        Confidence
                        <ArrowUpDown className="h-3.5 w-3.5" />
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--cm-border)]">
                  {filteredItems.map((item, idx) => {
                    const expanded = expandedId === item.id;
                    return (
                      <React.Fragment key={item.id}>
                        <tr
                          onClick={() => setExpandedId(expanded ? null : item.id)}
                          className="cursor-pointer transition-colors hover:bg-[var(--cm-surface)]"
                        >
                          <td className="px-4 py-4 tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                            {idx + 1}
                          </td>
                          <td className="px-4 py-4 text-[15px] font-medium text-[var(--cm-ink)]">
                            {item.movieTitle}
                          </td>
                          <td className="max-w-md px-4 py-4 text-[14px] leading-relaxed text-[var(--cm-ink-secondary)] sm:text-[15px]">
                            {expanded
                              ? item.reviewText
                              : truncateText(item.reviewText, 110)}
                          </td>
                          <td className="px-4 py-4">
                            {item.status === "done" && item.result ? (
                              <SentimentMark sentiment={item.result.sentiment} />
                            ) : item.status === "processing" ? (
                              <span className="text-[14px] font-medium text-[var(--cm-amber-ink)]">
                                Processing…
                              </span>
                            ) : item.status === "error" ? (
                              <span className="text-[14px] font-medium text-[var(--cm-negative)]">
                                Error
                              </span>
                            ) : (
                              <span className="text-[14px] text-[var(--cm-ink-secondary)]">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-right tabular-nums text-[15px] font-medium text-[var(--cm-ink)]">
                            {item.result ? formatPercent(item.result.confidence) : "—"}
                          </td>
                        </tr>
                        {expanded && item.result && (
                          <tr className="bg-[var(--cm-surface-sunken)]">
                            <td colSpan={5} className="px-6 py-4">
                              <div className="flex flex-wrap items-center justify-between gap-4 text-[14px]">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="mr-1 font-medium text-[var(--cm-ink)]">
                                    Key Words:
                                  </span>
                                  {item.result.influentialWords.map((w) => (
                                    <span
                                      key={w.word}
                                      className={cn(
                                        "border px-2.5 py-0.5 text-[13px]",
                                        w.polarity === "positive"
                                          ? "border-[var(--cm-positive)]/45 text-[var(--cm-positive)]"
                                          : "border-[var(--cm-negative)]/45 text-[var(--cm-negative)]"
                                      )}
                                    >
                                      {w.word} ({w.weight > 0 ? "+" : ""}
                                      {w.weight.toFixed(2)})
                                    </span>
                                  ))}
                                </div>
                                <span className="tabular-nums text-[var(--cm-ink-secondary)]">
                                  Positive {formatPercent(item.result.positiveProbability)} · Negative{" "}
                                  {formatPercent(item.result.negativeProbability)}
                                </span>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
