"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ML_PIPELINE_STAGES } from "@/data/mockMetrics";
import { cn } from "@/lib/utils";

export function PipelineDiagram() {
  const [activeId, setActiveId] = useState(ML_PIPELINE_STAGES[0].id);
  const activeStage =
    ML_PIPELINE_STAGES.find((stage) => stage.id === activeId) ??
    ML_PIPELINE_STAGES[0];

  return (
    <div className="space-y-5">
      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-[780px] items-stretch">
          {ML_PIPELINE_STAGES.map((stage, idx) => {
            const isActive = stage.id === activeId;
            return (
              <React.Fragment key={stage.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  className={cn(
                    "flex flex-1 cursor-pointer flex-col justify-between border p-4 text-left transition-colors duration-150",
                    isActive
                      ? "border-[#EAB54A] bg-[var(--cm-amber-tint)]"
                      : "border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] hover:border-[var(--cm-border-strong)]"
                  )}
                >
                  <span
                    className={cn(
                      "text-[13px] font-medium",
                      isActive ? "text-[var(--cm-amber-ink)]" : "text-[var(--cm-ink-secondary)]"
                    )}
                  >
                    {stage.shortLabel}
                  </span>
                  <p className="mt-2 font-editorial text-[18px] font-medium leading-snug text-[var(--cm-ink)]">
                    {stage.title}
                  </p>
                </button>

                {idx < ML_PIPELINE_STAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center px-2 text-[var(--cm-ink-secondary)]"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] p-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-6">
          <h4 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)]">
            {activeStage.title}
          </h4>
          <p className="text-[15px] leading-relaxed text-[var(--cm-ink-secondary)]">
            {activeStage.description}
          </p>
          <p className="pt-1 font-mono text-[13px] text-[var(--cm-ink-secondary)]">
            {activeStage.spec}
          </p>
        </div>

        <div className="flex flex-col justify-center border-t border-[var(--cm-border)] pt-4 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <span className="text-[13px] font-medium text-[var(--cm-ink-secondary)]">
            Example Output
          </span>
          <pre className="mt-2 overflow-x-auto border border-[var(--cm-border)] bg-[var(--cm-surface)] p-4 font-mono text-[13px] leading-relaxed text-[var(--cm-ink)]">
            {activeStage.exampleOutput}
          </pre>
        </div>
      </div>
    </div>
  );
}
