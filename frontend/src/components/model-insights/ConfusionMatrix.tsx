"use client";

import React, { useState } from "react";
import type { ConfusionMatrixData } from "@/types/sentiment";

interface ConfusionMatrixProps {
  data: ConfusionMatrixData;
}

export function ConfusionMatrix({ data }: ConfusionMatrixProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const total =
    data.truePositive +
    data.falseNegative +
    data.falsePositive +
    data.trueNegative;

  const cells = [
    {
      id: "tp",
      label: "True Positive",
      short: "TP",
      count: data.truePositive,
      note: "Positive reviews predicted as positive.",
      bg: "var(--cm-positive-tint)",
      accent: "var(--cm-positive)",
    },
    {
      id: "fn",
      label: "False Negative",
      short: "FN",
      count: data.falseNegative,
      note: "Positive reviews predicted as negative.",
      bg: "var(--cm-negative-tint)",
      accent: "var(--cm-negative)",
    },
    {
      id: "fp",
      label: "False Positive",
      short: "FP",
      count: data.falsePositive,
      note: "Negative reviews predicted as positive.",
      bg: "var(--cm-negative-tint)",
      accent: "var(--cm-negative)",
    },
    {
      id: "tn",
      label: "True Negative",
      short: "TN",
      count: data.trueNegative,
      note: "Negative reviews predicted as negative.",
      bg: "var(--cm-positive-tint)",
      accent: "var(--cm-positive)",
    },
  ];

  const activeCell = cells.find((c) => c.id === hovered) ?? cells[0];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Confusion Matrix
        </h3>
        <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
          n = {total.toLocaleString()}
        </span>
      </div>

      <div className="my-5 space-y-2.5">
        <div className="grid grid-cols-[100px_1fr_1fr] gap-2.5 text-center text-[13px] font-medium text-[var(--cm-ink-secondary)]">
          <span />
          <span>Pred. Positive</span>
          <span>Pred. Negative</span>
        </div>

        <div className="grid grid-cols-[100px_1fr_1fr] items-stretch gap-2.5">
          <div className="flex items-center justify-end pr-2 text-right text-[13px] font-medium text-[var(--cm-ink-secondary)]">
            Actual Positive
          </div>
          {cells.slice(0, 2).map((cell) => (
            <button
              key={cell.id}
              type="button"
              onMouseEnter={() => setHovered(cell.id)}
              onFocus={() => setHovered(cell.id)}
              className="flex min-h-[112px] cursor-pointer flex-col items-center justify-center border border-[var(--cm-border)] p-4 text-center transition-colors hover:border-[#EAB54A]"
              style={{ backgroundColor: cell.bg }}
            >
              <span className="text-[13px] font-medium text-[var(--cm-ink)]">
                {cell.label}
              </span>
              <span
                className="mt-1.5 font-editorial tabular-nums text-[30px] font-semibold leading-none"
                style={{ color: cell.accent }}
              >
                {cell.count.toLocaleString()}
              </span>
              <span className="mt-1 tabular-nums text-[13px] text-[var(--cm-ink-secondary)]">
                {((cell.count / total) * 100).toFixed(1)}%
              </span>
            </button>
          ))}

          <div className="flex items-center justify-end pr-2 text-right text-[13px] font-medium text-[var(--cm-ink-secondary)]">
            Actual Negative
          </div>
          {cells.slice(2, 4).map((cell) => (
            <button
              key={cell.id}
              type="button"
              onMouseEnter={() => setHovered(cell.id)}
              onFocus={() => setHovered(cell.id)}
              className="flex min-h-[112px] cursor-pointer flex-col items-center justify-center border border-[var(--cm-border)] p-4 text-center transition-colors hover:border-[#EAB54A]"
              style={{ backgroundColor: cell.bg }}
            >
              <span className="text-[13px] font-medium text-[var(--cm-ink)]">
                {cell.label}
              </span>
              <span
                className="mt-1.5 font-editorial tabular-nums text-[30px] font-semibold leading-none"
                style={{ color: cell.accent }}
              >
                {cell.count.toLocaleString()}
              </span>
              <span className="mt-1 tabular-nums text-[13px] text-[var(--cm-ink-secondary)]">
                {((cell.count / total) * 100).toFixed(1)}%
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--cm-border)] pt-3.5 text-[14px] text-[var(--cm-ink-secondary)]">
        <span className="mr-1.5 font-medium text-[var(--cm-ink)]">
          {activeCell.short} ({activeCell.count.toLocaleString()}):
        </span>
        {activeCell.note}
      </div>
    </div>
  );
}
