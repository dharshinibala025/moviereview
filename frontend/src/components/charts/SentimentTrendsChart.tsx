"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReviews } from "@/context/ReviewContext";
import { cn } from "@/lib/utils";
import type { TrendPoint } from "@/types/sentiment";

function TrendsTooltip({
  active,
  payload,
  mode,
}: {
  active?: boolean;
  payload?: Array<{ payload: TrendPoint }>;
  mode: "volume" | "rate";
}) {
  if (!active || !payload?.length) return null;
  const pt = payload[0].payload;
  return (
    <div className="border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] px-3.5 py-2.5 text-[14px] shadow-sm">
      <p className="border-b border-[var(--cm-border)] pb-1.5 font-medium text-[var(--cm-ink)]">
        {pt.label}
      </p>
      {mode === "volume" ? (
        <div className="mt-2 space-y-1 tabular-nums">
          <div className="flex items-center justify-between gap-6">
            <span className="flex items-center gap-2 text-[var(--cm-ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--cm-positive)]" />
              Positive
            </span>
            <span className="font-medium text-[var(--cm-ink)]">{pt.positive}</span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="flex items-center gap-2 text-[var(--cm-ink-secondary)]">
              <span className="h-2 w-2 rounded-full bg-[var(--cm-negative)]" />
              Negative
            </span>
            <span className="font-medium text-[var(--cm-ink)]">{pt.negative}</span>
          </div>
          <div className="flex items-center justify-between gap-6 border-t border-[var(--cm-border)] pt-1 text-[var(--cm-ink-secondary)]">
            <span>Total</span>
            <span className="font-medium text-[var(--cm-ink)]">{pt.total}</span>
          </div>
        </div>
      ) : (
        <div className="mt-2 tabular-nums">
          <div className="font-semibold text-[var(--cm-positive)]">
            {pt.positiveRate.toFixed(1)}% positive
          </div>
          <p className="text-[13px] text-[var(--cm-ink-secondary)]">
            {pt.positive} positive · {pt.negative} negative
          </p>
        </div>
      )}
    </div>
  );
}

export function SentimentTrendsChart() {
  const { trends } = useReviews();
  const [mode, setMode] = useState<"volume" | "rate">("volume");

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Sentiment Trends
        </h3>

        <div className="flex items-center border border-[var(--cm-border-strong)] text-[14px]">
          <button
            type="button"
            onClick={() => setMode("volume")}
            className={cn(
              "cursor-pointer px-3.5 py-1.5 font-medium transition-colors",
              mode === "volume"
                ? "bg-[#EAB54A] text-[#151719]"
                : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
            )}
          >
            Volume
          </button>
          <button
            type="button"
            onClick={() => setMode("rate")}
            className={cn(
              "cursor-pointer border-l border-[var(--cm-border-strong)] px-3.5 py-1.5 font-medium transition-colors",
              mode === "rate"
                ? "bg-[#EAB54A] text-[#151719]"
                : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
            )}
          >
            Positive %
          </button>
        </div>
      </div>

      <div className="my-4 h-[310px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={trends}
            margin={{ top: 12, right: 12, left: -14, bottom: 4 }}
          >
            <CartesianGrid
              stroke="var(--cm-border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--cm-ink-secondary)", fontSize: 13 }}
              axisLine={{ stroke: "var(--cm-border)" }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fill: "var(--cm-ink-secondary)", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              domain={mode === "rate" ? [0, 100] : [0, "auto"]}
              tickFormatter={(val) => (mode === "rate" ? `${val}%` : `${val}`)}
            />
            <Tooltip
              content={<TrendsTooltip mode={mode} />}
              cursor={{ stroke: "var(--cm-border-strong)", strokeDasharray: "3 3" }}
            />
            {mode === "volume" ? (
              <>
                <Area
                  type="monotone"
                  dataKey="positive"
                  name="Positive"
                  stroke="var(--cm-positive)"
                  strokeWidth={2.2}
                  fill="var(--cm-positive)"
                  fillOpacity={0.1}
                  animationDuration={500}
                  activeDot={{ r: 4, fill: "var(--cm-positive)", stroke: "var(--cm-surface)", strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="negative"
                  name="Negative"
                  stroke="var(--cm-negative)"
                  strokeWidth={2.2}
                  fill="var(--cm-negative)"
                  fillOpacity={0.1}
                  animationDuration={500}
                  activeDot={{ r: 4, fill: "var(--cm-negative)", stroke: "var(--cm-surface)", strokeWidth: 2 }}
                />
              </>
            ) : (
              <Area
                type="monotone"
                dataKey="positiveRate"
                name="Positive Share"
                stroke="#EAB54A"
                strokeWidth={2.2}
                fill="#EAB54A"
                fillOpacity={0.14}
                animationDuration={500}
                activeDot={{ r: 4, fill: "#EAB54A", stroke: "#151719", strokeWidth: 1.5 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-[var(--cm-border)] pt-3.5 text-[14px] text-[var(--cm-ink-secondary)]">
        {mode === "volume" ? (
          <>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--cm-positive)]" />
              Positive reviews
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--cm-negative)]" />
              Negative reviews
            </span>
          </>
        ) : (
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EAB54A]" />
            Daily positive share (%)
          </span>
        )}
      </div>
    </div>
  );
}
