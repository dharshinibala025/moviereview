"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReviews } from "@/context/ReviewContext";
import type { MovieComparisonPoint } from "@/types/sentiment";

function MovieTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: MovieComparisonPoint }>;
}) {
  if (!active || !payload?.length) return null;
  const movie = payload[0].payload;
  return (
    <div className="border border-[var(--cm-border-strong)] bg-[var(--cm-surface-elevated)] px-3.5 py-2.5 text-[14px] shadow-sm">
      <p className="border-b border-[var(--cm-border)] pb-1.5 font-medium text-[var(--cm-ink)]">
        {movie.movieTitle}
      </p>
      <div className="mt-2 space-y-1 tabular-nums">
        <div className="flex justify-between gap-6">
          <span className="text-[var(--cm-positive)]">Positive</span>
          <span className="font-medium text-[var(--cm-ink)]">{movie.positive}</span>
        </div>
        <div className="flex justify-between gap-6">
          <span className="text-[var(--cm-negative)]">Negative</span>
          <span className="font-medium text-[var(--cm-ink)]">{movie.negative}</span>
        </div>
        <div className="flex justify-between gap-6 border-t border-[var(--cm-border)] pt-1 text-[var(--cm-ink-secondary)]">
          <span>Avg. Confidence</span>
          <span className="font-medium text-[var(--cm-ink)]">
            {movie.avgConfidence.toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function MovieComparisonChart() {
  const { movieComparison } = useReviews();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Movie-wise Sentiment
        </h3>
        <span className="text-[14px] text-[var(--cm-ink-secondary)]">Top titles</span>
      </div>

      <div className="my-4 h-[300px] w-full">
        {movieComparison.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={movieComparison}
              layout="vertical"
              margin={{ top: 6, right: 16, left: 4, bottom: 4 }}
              barSize={16}
            >
              <CartesianGrid
                stroke="var(--cm-border)"
                strokeDasharray="3 3"
                horizontal={false}
              />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fill: "var(--cm-ink-secondary)", fontSize: 13 }}
                axisLine={{ stroke: "var(--cm-border)" }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="shortTitle"
                width={136}
                tick={{ fill: "var(--cm-ink)", fontSize: 13 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={<MovieTooltip />}
                cursor={{ fill: "var(--cm-surface-sunken)", opacity: 0.65 }}
              />
              <Bar
                dataKey="positive"
                stackId="a"
                fill="var(--cm-positive)"
                name="Positive"
                animationDuration={500}
              />
              <Bar
                dataKey="negative"
                stackId="a"
                fill="var(--cm-negative)"
                name="Negative"
                animationDuration={500}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-[15px] text-[var(--cm-ink-secondary)]">
            Analyze reviews to compare titles.
          </div>
        )}
      </div>

      <div className="flex items-center gap-6 border-t border-[var(--cm-border)] pt-3.5 text-[14px] text-[var(--cm-ink-secondary)]">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[var(--cm-positive)]" />
          Positive
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[var(--cm-negative)]" />
          Negative
        </span>
      </div>
    </div>
  );
}
