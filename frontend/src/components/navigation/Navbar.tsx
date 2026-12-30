"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/analyzer", label: "Analyze" },
  { href: "/bulk-analysis", label: "Bulk Analysis" },
  { href: "/history", label: "Review History" },
  { href: "/model-insights", label: "Model Insights" },
];

export function CineMoodLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="5"
          width="28"
          height="22"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <line x1="7" y1="5" x2="7" y2="27" stroke="currentColor" strokeWidth="1.2" />
        <line x1="25" y1="5" x2="25" y2="27" stroke="currentColor" strokeWidth="1.2" />
        <rect x="4" y="8" width="1.5" height="2.2" fill="currentColor" />
        <rect x="4" y="14.9" width="1.5" height="2.2" fill="currentColor" />
        <rect x="4" y="21.8" width="1.5" height="2.2" fill="currentColor" />
        <rect x="26.5" y="8" width="1.5" height="2.2" fill="currentColor" />
        <rect x="26.5" y="14.9" width="1.5" height="2.2" fill="currentColor" />
        <rect x="26.5" y="21.8" width="1.5" height="2.2" fill="currentColor" />
        <circle cx="16" cy="16" r="4.5" stroke="#EAB54A" strokeWidth="1.75" />
        <circle cx="16" cy="16" r="1.4" fill="#EAB54A" />
      </svg>
      <span className="font-editorial text-[28px] font-semibold leading-none tracking-[-0.02em] text-[var(--cm-ink)]">
        CineMood
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cm-border)] bg-[var(--cm-surface)]">
      <div className="flex h-[75px] w-full items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-offset-4"
          aria-label="CineMood home"
        >
          <CineMoodLogo />
        </Link>

        {/* Desktop horizontal nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-full items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex h-full items-center whitespace-nowrap text-[16px] font-medium tracking-[0.01em] transition-colors duration-150 xl:text-[17px]",
                  active
                    ? "text-[var(--cm-ink)]"
                    : "text-[var(--cm-ink-secondary)] hover:text-[var(--cm-ink)]"
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EAB54A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? `Switch to ${theme === "dark" ? "light" : "dark"} theme`
                : "Toggle color theme"
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--cm-border)] text-[var(--cm-ink)] transition-colors hover:border-[var(--cm-ink)]"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#EAB54A]" strokeWidth={1.6} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.6} />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/settings"
            aria-label="Profile and preferences"
            className={cn(
              "flex h-9 w-9 items-center justify-center border transition-colors",
              pathname.startsWith("/settings")
                ? "border-[#EAB54A] bg-[var(--cm-amber-tint)] text-[var(--cm-ink)]"
                : "border-[var(--cm-border)] text-[var(--cm-ink)] hover:border-[var(--cm-ink)]"
            )}
          >
            <User className="h-4 w-4" strokeWidth={1.6} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[var(--cm-border)] text-[var(--cm-ink)] transition-colors hover:border-[var(--cm-ink)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.7} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down nav */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--cm-border)] bg-[var(--cm-surface-elevated)] lg:hidden"
          >
            <div className="divide-y divide-[var(--cm-border)] px-4 sm:px-6">
              {NAV_ITEMS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-sm transition-colors",
                      active
                        ? "font-medium text-[var(--cm-ink)]"
                        : "text-[var(--cm-ink-secondary)]"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums text-[11px] text-[var(--cm-muted)]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EAB54A]" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/settings"
                className={cn(
                  "flex items-center justify-between py-3.5 text-sm transition-colors",
                  pathname.startsWith("/settings")
                    ? "font-medium text-[var(--cm-ink)]"
                    : "text-[var(--cm-ink-secondary)]"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className="tabular-nums text-[11px] text-[var(--cm-muted)]">
                    06
                  </span>
                  <span>Settings &amp; Profile</span>
                </span>
                {pathname.startsWith("/settings") && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EAB54A]" />
                )}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
