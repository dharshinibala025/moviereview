"use client";

import React, { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useReviews } from "@/context/ReviewContext";
import { formatPercent } from "@/lib/utils";

interface SliceData {
  name: string;
  value: number;
  pct: number;
  color: string;
  key: "positive" | "negative";
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: SliceData }>;
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] px-3.5 py-2.5 text-[14px] shadow-sm">
      <div className="flex items-center gap-2 font-medium text-[var(--cm-ink)]">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.name}</span>
      </div>
      <div className="mt-1 tabular-nums text-[var(--cm-ink-secondary)]">
        <span className="font-semibold text-[var(--cm-ink)]">{item.value}</span> reviews (
        {formatPercent(item.pct)})
      </div>
    </div>
  );
}

export function SentimentDistributionRing() {
  const { stats } = useReviews();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const data = useMemo<SliceData[]>(
    () => [
      {
        name: "Positive",
        value: stats.positive,
        pct: stats.positiveRate,
        color: "var(--cm-positive)",
        key: "positive",
      },
      {
        name: "Negative",
        value: stats.negative,
        pct: stats.negativeRate,
        color: "var(--cm-negative)",
        key: "negative",
      },
    ],
    [stats]
  );

  const focused = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Sentiment Distribution
        </h3>
        <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
          {stats.total} total
        </span>
      </div>

      <div className="relative my-4 h-[290px] w-full sm:h-[310px]">
        {stats.total > 0 ? (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius="64%"
                  outerRadius="86%"
                  paddingAngle={2}
                  dataKey="value"
                  stroke="var(--cm-surface)"
                  strokeWidth={2}
                  startAngle={90}
                  endAngle={-270}
                  animationDuration={500}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {data.map((entry, idx) => (
                    <Cell
                      key={entry.key}
                      fill={entry.color}
                      fillOpacity={
                        activeIndex === null || activeIndex === idx ? 1 : 0.35
                      }
                      style={{ cursor: "pointer", transition: "fill-opacity 160ms ease" }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[14px] font-medium text-[var(--cm-ink-secondary)]">
                {focused ? focused.name : "Total Reviews"}
              </span>
              <span
                className="mt-1 font-editorial tabular-nums text-[38px] font-semibold leading-none tracking-[-0.02em]"
                style={{ color: focused ? focused.color : "var(--cm-ink)" }}
              >
                {focused ? formatPercent(focused.pct, 0) : stats.total}
              </span>
              <span className="mt-1.5 tabular-nums text-[13px] text-[var(--cm-ink-secondary)]">
                {focused
                  ? `${focused.value} of ${stats.total}`
                  : `${formatPercent(stats.positiveRate)} positive`}
              </span>
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-[15px] text-[var(--cm-ink-secondary)]">
            No reviews available yet.
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 divide-x divide-[var(--cm-border)] border-t border-[var(--cm-border)] pt-3.5">
        {data.map((entry, idx) => (
          <button
            key={entry.key}
            type="button"
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
            className="flex cursor-pointer flex-col gap-1 px-4 text-left transition-opacity first:pl-0 last:pr-0 hover:opacity-100"
            style={{
              opacity: activeIndex === null || activeIndex === idx ? 1 : 0.55,
            }}
          >
            <div className="flex items-center gap-2 text-[14px] font-medium text-[var(--cm-ink-secondary)]">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span>{entry.name}</span>
            </div>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="font-editorial text-[24px] font-semibold text-[var(--cm-ink)]">
                {entry.value}
              </span>
              <span className="text-[14px] text-[var(--cm-ink-secondary)]">
                {formatPercent(entry.pct)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
