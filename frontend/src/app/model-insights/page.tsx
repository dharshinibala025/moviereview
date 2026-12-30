"use client";

import React from "react";
import { ConfusionMatrix } from "@/components/model-insights/ConfusionMatrix";
import {
  DatasetDistributionChart,
  TrainTestComparisonChart,
} from "@/components/model-insights/DatasetCharts";
import { PipelineDiagram } from "@/components/model-insights/PipelineDiagram";
import { RocCurveChart } from "@/components/model-insights/RocCurveChart";
import { DemoBadge, SectionHeading } from "@/components/ui/EditorialPrimitives";
import { MOCK_MODEL_METRICS } from "@/data/mockMetrics";
import { cn, formatPercent } from "@/lib/utils";

export default function ModelInsightsPage() {
  const m = MOCK_MODEL_METRICS;

  const kpis = [
    { label: "Accuracy", value: formatPercent(m.accuracy) },
    { label: "Precision", value: formatPercent(m.precision) },
    { label: "Recall", value: formatPercent(m.recall) },
    { label: "F1 Score", value: formatPercent(m.f1Score) },
  ];

  const posFeatures = m.topFeatures.filter((f) => f.polarity === "positive");
  const negFeatures = m.topFeatures.filter((f) => f.polarity === "negative");

  return (
    <div className="cm-container space-y-10 py-8 sm:py-10">
      <SectionHeading
        asPage
        title="Model Performance"
        badge={m.isMockData ? <DemoBadge label="Demo Mode" /> : undefined}
        description={`${m.modelName} · ${m.vectorizer}`}
      />

      {/* Core evaluation metrics */}
      <section aria-label="Core evaluation metrics">
        <div className="grid grid-cols-2 divide-y divide-[var(--cm-border)] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="p-6 odd:border-r odd:border-[var(--cm-border)] lg:odd:border-r-0"
            >
              <span className="block text-[14px] font-medium text-[var(--cm-ink-secondary)] sm:text-[15px]">
                {item.label}
              </span>
              <p className="mt-2.5 font-editorial tabular-nums text-[34px] font-semibold leading-none tracking-[-0.02em] text-[var(--cm-ink)] sm:text-[40px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Confusion matrix & ROC curve */}
      <section className="grid grid-cols-1 gap-10 border-b border-[var(--cm-border)] pb-10 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-6 lg:border-r lg:border-[var(--cm-border)] lg:pr-10">
          <ConfusionMatrix data={m.confusionMatrix} />
        </div>
        <div className="lg:col-span-6 lg:pl-10">
          <RocCurveChart data={m.rocCurve} auc={m.rocAuc} />
        </div>
      </section>

      {/* Dataset distribution & split comparison */}
      <section className="grid grid-cols-1 gap-10 border-b border-[var(--cm-border)] pb-10 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-5 lg:border-r lg:border-[var(--cm-border)] lg:pr-10">
          <DatasetDistributionChart data={m.datasetDistribution} />
        </div>
        <div className="lg:col-span-7 lg:pl-10">
          <TrainTestComparisonChart data={m.splitComparison} />
        </div>
      </section>

      {/* Pipeline */}
      <section className="space-y-6">
        <SectionHeading title="Pipeline" />
        <PipelineDiagram />
      </section>

      {/* Top weighted terms */}
      <section className="space-y-6">
        <SectionHeading title="Top Features" />

        <div className="grid grid-cols-1 divide-y divide-[var(--cm-border)] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {[
            { heading: "Positive Terms", items: posFeatures, pos: true },
            { heading: "Negative Terms", items: negFeatures, pos: false },
          ].map((col) => (
            <div key={col.heading} className="p-6">
              <h3
                className={cn(
                  "mb-4 text-[16px] font-medium",
                  col.pos ? "text-[var(--cm-positive)]" : "text-[var(--cm-negative)]"
                )}
              >
                {col.heading}
              </h3>
              <div className="space-y-3.5">
                {col.items.map((item) => {
                  const pct = Math.min(100, (Math.abs(item.coefficient) / 5.2) * 100);
                  return (
                    <div key={item.term} className="space-y-1.5">
                      <div className="flex items-baseline justify-between text-[15px]">
                        <span className="font-mono text-[var(--cm-ink)]">
                          {item.term}
                        </span>
                        <span className="tabular-nums text-[14px] text-[var(--cm-ink-secondary)]">
                          {item.coefficient > 0 ? "+" : ""}
                          {item.coefficient.toFixed(2)}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-[var(--cm-surface-sunken)]">
                        <div
                          className={cn(
                            "h-full",
                            col.pos ? "bg-[var(--cm-positive)]" : "bg-[var(--cm-negative)]"
                          )}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
