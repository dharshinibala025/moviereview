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
import type { ModelEvaluationMetrics } from "@/types/sentiment";

export function DatasetDistributionChart({
  data,
}: {
  data: ModelEvaluationMetrics["datasetDistribution"];
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Dataset Distribution
        </h3>
      </div>

      <div className="my-4 h-[270px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 12, left: -8, bottom: 4 }}
            barSize={36}
          >
            <CartesianGrid
              stroke="var(--cm-border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="split"
              tick={{ fill: "var(--cm-ink)", fontSize: 13 }}
              axisLine={{ stroke: "var(--cm-border)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--cm-ink-secondary)", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              cursor={{ fill: "var(--cm-surface-sunken)", opacity: 0.65 }}
              contentStyle={{
                backgroundColor: "var(--cm-surface-elevated)",
                borderColor: "var(--cm-border-strong)",
                borderRadius: 0,
                fontSize: 14,
                color: "var(--cm-ink)",
              }}
            />
            <Bar dataKey="positive" stackId="s" fill="var(--cm-positive)" name="Positive" />
            <Bar dataKey="negative" stackId="s" fill="var(--cm-negative)" name="Negative" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 divide-x divide-[var(--cm-border)] border-t border-[var(--cm-border)] pt-3.5 text-[14px] tabular-nums">
        {data.map((d) => (
          <div key={d.split} className="px-3 first:pl-0 last:pr-0">
            <span className="block text-[13px] text-[var(--cm-ink-secondary)]">
              {d.split}
            </span>
            <span className="mt-0.5 block font-medium text-[var(--cm-ink)]">
              {d.total.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrainTestComparisonChart({
  data,
}: {
  data: ModelEvaluationMetrics["splitComparison"];
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-baseline justify-between border-b border-[var(--cm-border)] pb-3">
        <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)] sm:text-[22px]">
          Training vs. Testing
        </h3>
      </div>

      <div className="my-4 h-[270px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
            barGap={4}
            barSize={18}
          >
            <CartesianGrid
              stroke="var(--cm-border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="metric"
              tick={{ fill: "var(--cm-ink)", fontSize: 13 }}
              axisLine={{ stroke: "var(--cm-border)" }}
              tickLine={false}
            />
            <YAxis
              domain={[80, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: "var(--cm-ink-secondary)", fontSize: 13 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => `${Number(value).toFixed(1)}%`}
              cursor={{ fill: "var(--cm-surface-sunken)", opacity: 0.65 }}
              contentStyle={{
                backgroundColor: "var(--cm-surface-elevated)",
                borderColor: "var(--cm-border-strong)",
                borderRadius: 0,
                fontSize: 14,
                color: "var(--cm-ink)",
              }}
            />
            <Bar dataKey="training" fill="var(--cm-ink-secondary)" name="Training" />
            <Bar dataKey="testing" fill="#EAB54A" name="Testing" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 border-t border-[var(--cm-border)] pt-3.5 text-[14px] text-[var(--cm-ink-secondary)]">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[var(--cm-ink-secondary)]" />
          Training
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 bg-[#EAB54A]" />
          Testing
        </span>
      </div>
    </div>
  );
}
