import React from "react";
import Link from "next/link";
import { DemoBadge } from "@/components/ui/EditorialPrimitives";
import { apiConfig } from "@/services/api";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--cm-border)] bg-[var(--cm-surface)]">
      <div className="cm-container flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-editorial text-[20px] font-semibold text-[var(--cm-ink)]">
            CineMood
          </span>
          {apiConfig.useMock && <DemoBadge label="Demo Mode" />}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[var(--cm-ink-secondary)]">
          <Link href="/" className="transition-colors hover:text-[var(--cm-ink)]">
            Overview
          </Link>
          <Link href="/analyzer" className="transition-colors hover:text-[var(--cm-ink)]">
            Analyze
          </Link>
          <Link href="/bulk-analysis" className="transition-colors hover:text-[var(--cm-ink)]">
            Bulk Analysis
          </Link>
          <Link href="/history" className="transition-colors hover:text-[var(--cm-ink)]">
            Review History
          </Link>
          <Link href="/model-insights" className="transition-colors hover:text-[var(--cm-ink)]">
            Model Insights
          </Link>
          <Link href="/settings" className="transition-colors hover:text-[var(--cm-ink)]">
            Settings
          </Link>
        </div>
      </div>
    </footer>
  );
}
