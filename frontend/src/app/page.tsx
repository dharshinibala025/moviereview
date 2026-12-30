"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, FileText } from "lucide-react";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { StatsStrip } from "@/components/dashboard/StatsStrip";

const STEPS = [
  {
    number: "Step 1",
    title: "Enter a Review",
    description: "Paste any movie review text.",
    icon: FileText,
  },
  {
    number: "Step 2",
    title: "TF-IDF & Logistic Regression",
    description: "Clean, vectorize, and classify sentiment.",
    icon: Cpu,
  },
  {
    number: "Step 3",
    title: "Instant Mood Result",
    description: "Get Positive/Negative prediction with confidence score.",
    icon: CheckCircle2,
  },
];

export default function OverviewPage() {
  return (
    <div>
      <HeroSection />
      <StatsStrip />

      <div className="cm-container space-y-16 py-14 sm:py-20">
        {/* How It Works */}
        <section aria-label="How it works" className="space-y-8">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-[24px] font-medium leading-snug tracking-[-0.015em] text-[var(--cm-ink)] sm:text-[28px]">
              How It Works
            </h2>
            <p className="text-[15px] text-[var(--cm-ink-secondary)] sm:text-[16px]">
              Three simple steps from raw review text to sentiment prediction.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col gap-4 border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[var(--cm-border-strong)] text-[#EAB54A]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <span className="text-[13px] font-medium text-[var(--cm-ink-secondary)]">
                      {step.number}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[var(--cm-ink-secondary)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section
          aria-label="Get started"
          className="flex flex-col items-center justify-center border-t border-[var(--cm-border)] pt-14 text-center sm:pt-16"
        >
          <h2 className="font-editorial text-[28px] font-medium tracking-[-0.02em] text-[var(--cm-ink)] sm:text-[34px]">
            Ready to test the model?
          </h2>
          <p className="mt-2.5 max-w-md text-[15px] text-[var(--cm-ink-secondary)] sm:text-[16px]">
            Enter any movie review and get an instant sentiment prediction.
          </p>
          <Link
            href="/analyzer"
            className="mt-7 inline-flex items-center gap-2 rounded-[2px] border border-[#EAB54A] bg-[#EAB54A] px-6 py-3 text-[15px] font-medium text-[#151719] transition-colors hover:bg-[#f0c05f] sm:text-[16px]"
          >
            <span>Analyze a Review</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </section>
      </div>
    </div>
  );
}
