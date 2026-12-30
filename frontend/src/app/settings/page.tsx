"use client";

import React, { useState } from "react";
import { Check, Download, Moon, RotateCcw, Sun, Trash2 } from "lucide-react";
import {
  ActionButton,
  DemoBadge,
  SectionHeading,
} from "@/components/ui/EditorialPrimitives";
import { useReviews } from "@/context/ReviewContext";
import { useTheme } from "@/context/ThemeContext";
import { exportHistoryToCsv } from "@/lib/csvExport";
import { cn } from "@/lib/utils";
import { apiConfig } from "@/services/api";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const {
    reviews,
    preferences,
    updatePreferences,
    clearAllReviews,
    resetDemoData,
  } = useReviews();
  const [notice, setNotice] = useState<string | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <div className="cm-container space-y-10 py-8 sm:py-10">
      <SectionHeading asPage title="Settings" />

      {notice && (
        <div
          role="status"
          className="flex items-center gap-2 border-l-2 border-[var(--cm-positive)] bg-[var(--cm-positive-tint)] px-4 py-3 text-[14px] text-[var(--cm-positive)]"
        >
          <Check className="h-4 w-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* Appearance */}
      <section className="space-y-4 border-b border-[var(--cm-border)] pb-8">
        <h2 className="font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
          Appearance
        </h2>

        <div className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              mode: "light" as const,
              title: "Light Mode",
              desc: "Warm ivory background with dark ink.",
              icon: Sun,
            },
            {
              mode: "dark" as const,
              title: "Dark Mode",
              desc: "Charcoal background with high-contrast text.",
              icon: Moon,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = theme === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => setTheme(item.mode)}
                className={cn(
                  "flex cursor-pointer items-start gap-4 border p-4 text-left transition-colors",
                  active
                    ? "border-[#EAB54A] bg-[var(--cm-amber-tint)]"
                    : "border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] hover:border-[var(--cm-border-strong)]"
                )}
              >
                <Icon className="mt-0.5 h-5 w-5 text-[var(--cm-ink)]" strokeWidth={1.6} />
                <div>
                  <p className="text-[16px] font-medium text-[var(--cm-ink)]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[var(--cm-ink-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Preferences */}
      <section className="space-y-4 border-b border-[var(--cm-border)] pb-8">
        <h2 className="font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
          Preferences
        </h2>

        <div className="max-w-3xl divide-y divide-[var(--cm-border)] border border-[var(--cm-border)] bg-[var(--cm-surface-elevated)]">
          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-[16px] font-medium text-[var(--cm-ink)]">
                Auto-save analyzed reviews
              </p>
              <p className="text-[14px] text-[var(--cm-ink-secondary)]">
                Add each analyzed review to Review History automatically.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.autoSaveToHistory}
              onChange={(e) => {
                updatePreferences({ autoSaveToHistory: e.target.checked });
                flash("Preferences updated.");
              }}
              aria-label="Auto-save analyzed reviews"
              className="h-4 w-4 cursor-pointer accent-[#EAB54A]"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-[16px] font-medium text-[var(--cm-ink)]">
                Default history view
              </p>
              <p className="text-[14px] text-[var(--cm-ink-secondary)]">
                Choose how Review History opens.
              </p>
            </div>
            <select
              value={preferences.defaultHistoryView}
              aria-label="Default history view"
              onChange={(e) => {
                updatePreferences({
                  defaultHistoryView: e.target.value as "timeline" | "table",
                });
                flash("Default view saved.");
              }}
              className="rounded-[2px] border border-[var(--cm-border-strong)] bg-[var(--cm-surface)] px-3.5 py-2 text-[14px] text-[var(--cm-ink)]"
            >
              <option value="table">Table</option>
              <option value="timeline">Timeline</option>
            </select>
          </div>
        </div>
      </section>

      {/* API Status */}
      <section className="space-y-4 border-b border-[var(--cm-border)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
            API Status
          </h2>
          <DemoBadge label={apiConfig.useMock ? "Demo Mode" : "Live API"} />
        </div>

        <div className="grid max-w-3xl grid-cols-1 gap-px border border-[var(--cm-border)] bg-[var(--cm-border)] text-[14px] sm:grid-cols-3">
          <div className="bg-[var(--cm-surface-elevated)] p-4">
            <span className="block text-[13px] text-[var(--cm-ink-secondary)]">
              API Base URL
            </span>
            <span className="mt-1 block truncate font-mono text-[var(--cm-ink)]">
              {apiConfig.baseUrl || "Not configured"}
            </span>
          </div>
          <div className="bg-[var(--cm-surface-elevated)] p-4">
            <span className="block text-[13px] text-[var(--cm-ink-secondary)]">
              Mode
            </span>
            <span className="mt-1 block font-mono text-[var(--cm-amber-ink)]">
              {apiConfig.useMock ? "DEMO" : "LIVE"}
            </span>
          </div>
          <div className="bg-[var(--cm-surface-elevated)] p-4">
            <span className="block text-[13px] text-[var(--cm-ink-secondary)]">
              Timeout
            </span>
            <span className="mt-1 block font-mono tabular-nums text-[var(--cm-ink)]">
              {apiConfig.timeoutMs} ms
            </span>
          </div>
        </div>
      </section>

      {/* Local Data */}
      <section className="space-y-4">
        <div>
          <h2 className="font-editorial text-[22px] font-medium text-[var(--cm-ink)]">
            Local Storage
          </h2>
          <p className="mt-1 text-[15px] text-[var(--cm-ink-secondary)]">
            {reviews.length} reviews stored locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ActionButton
            variant="outline"
            onClick={() => exportHistoryToCsv(reviews)}
            disabled={reviews.length === 0}
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </ActionButton>
          <ActionButton
            variant="outline"
            onClick={() => {
              resetDemoData();
              flash("Demo reviews restored.");
            }}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restore Demo Data</span>
          </ActionButton>
          <ActionButton
            variant="danger"
            onClick={() => {
              clearAllReviews();
              flash("Local review history cleared.");
            }}
            disabled={reviews.length === 0}
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear History</span>
          </ActionButton>
        </div>
      </section>
    </div>
  );
}
