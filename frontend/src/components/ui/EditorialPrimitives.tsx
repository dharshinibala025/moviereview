"use client";

import React from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SentimentLabel } from "@/types/sentiment";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  badge?: React.ReactNode;
  asPage?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  action,
  badge,
  asPage = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-b border-[var(--cm-border)] pb-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-3">
          {asPage ? (
            <h1 className="font-editorial text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[var(--cm-ink)] sm:text-[32px] lg:text-[36px]">
              {title}
            </h1>
          ) : (
            <h2 className="font-editorial text-[20px] font-medium leading-snug tracking-[-0.015em] text-[var(--cm-ink)] sm:text-[22px] lg:text-[24px]">
              {title}
            </h2>
          )}
          {badge}
        </div>
        {description && (
          <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--cm-ink-secondary)] sm:text-[16px]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{action}</div>}
    </div>
  );
}

interface SentimentMarkProps {
  sentiment: SentimentLabel;
  confidence?: number;
  className?: string;
  size?: "sm" | "md";
}

export function SentimentMark({
  sentiment,
  confidence,
  className,
  size = "sm",
}: SentimentMarkProps) {
  const isPositive = sentiment === "positive";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[2px] font-medium",
        size === "sm" ? "text-[14px]" : "text-[15px]",
        isPositive ? "text-[var(--cm-positive)]" : "text-[var(--cm-negative)]",
        className
      )}
    >
      <span
        className={cn(
          "inline-block shrink-0 rounded-full",
          size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5",
          isPositive ? "bg-[var(--cm-positive)]" : "bg-[var(--cm-negative)]"
        )}
      />
      <span>{isPositive ? "Positive" : "Negative"}</span>
      {confidence !== undefined && (
        <span className="tabular-nums text-[var(--cm-ink-secondary)]">
          · {confidence.toFixed(1)}%
        </span>
      )}
    </span>
  );
}

export function DemoBadge({
  label = "Demo Mode",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      title="Displayed values use mock demonstration data until the live backend is connected."
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[2px] border border-[#EAB54A]/60 bg-[var(--cm-amber-tint)] px-2.5 py-0.5 text-[13px] font-medium text-[var(--cm-amber-ink)]",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#EAB54A]" />
      <span>{label}</span>
    </span>
  );
}

interface DemoNoticeProps {
  label?: string;
  message: string;
  className?: string;
}

export function DemoNotice({
  label = "Demo Mode",
  message,
  className,
}: DemoNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-center gap-2.5 border-l-2 border-[#EAB54A] bg-[var(--cm-amber-tint)] px-3.5 py-2.5 text-[14px] leading-relaxed text-[var(--cm-ink)]",
        className
      )}
    >
      <Info
        className="h-4 w-4 shrink-0 text-[var(--cm-amber-ink)]"
        strokeWidth={1.75}
      />
      <p>
        <span className="mr-1.5 font-medium text-[var(--cm-amber-ink)]">
          {label}:
        </span>
        <span className="text-[var(--cm-ink)]">{message}</span>
      </p>
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "amber" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function ActionButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--cm-ink)] text-[var(--cm-surface)] hover:opacity-90 border border-[var(--cm-ink)] font-medium",
    amber:
      "bg-[#EAB54A] text-[#151719] hover:bg-[#f0c05f] border border-[#EAB54A] font-medium",
    outline:
      "bg-transparent text-[var(--cm-ink)] border border-[var(--cm-border-strong)] hover:border-[var(--cm-ink)] font-medium",
    ghost:
      "bg-transparent text-[var(--cm-ink-secondary)] border border-transparent hover:text-[var(--cm-ink)] hover:bg-[var(--cm-surface-sunken)] font-medium",
    danger:
      "bg-transparent text-[var(--cm-negative)] border border-[var(--cm-negative)]/50 hover:bg-[var(--cm-negative-tint)] font-medium",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "px-3.5 py-2 text-[14px] gap-1.5",
    md: "px-4 py-2.5 text-[15px] gap-2",
    lg: "px-5 py-3 text-[15px] gap-2 sm:text-[16px]",
  };

  return (
    <button
      {...props}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-[2px] transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-45",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-[var(--cm-border-strong)] px-6 py-14 text-center">
      {icon && <div className="mb-4 text-[var(--cm-ink-secondary)]">{icon}</div>}
      <h3 className="font-editorial text-[20px] font-medium text-[var(--cm-ink)]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-[15px] text-[var(--cm-ink-secondary)]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
