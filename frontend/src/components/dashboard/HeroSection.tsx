"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { apiConfig } from "@/services/api";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--cm-border)] bg-[#151719] text-[#F5F5F5]">
      <div className="absolute inset-0">
        <img
          src="/images/hero-cinema.jpg"
          alt="Cinema auditorium illuminated by a warm amber projector beam"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#151719]/95 via-[#151719]/80 to-[#151719]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#151719]/85 via-transparent to-[#151719]/45"
        />
      </div>

      <div className="cm-container relative flex min-h-[380px] flex-col justify-center py-14 sm:min-h-[420px] sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {apiConfig.useMock && (
            <span className="mb-5 inline-flex items-center gap-2 rounded-[2px] border border-[#EAB54A]/60 bg-[#151719]/75 px-2.5 py-1 text-[13px] font-medium text-[#EAB54A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EAB54A]" />
              Demo Mode
            </span>
          )}

          <h1 className="font-editorial text-[40px] font-medium leading-[1.08] tracking-[-0.02em] text-[#F5F5F5] sm:text-[56px] lg:text-[64px]">
            Every Review Tells a Story.
          </h1>

          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#E4E4E7] sm:text-[18px]">
            Discover audience sentiment through movie reviews.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/analyzer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#EAB54A] bg-[#EAB54A] px-5 py-3 text-[15px] font-medium text-[#151719] transition-colors hover:bg-[#f0c05f] sm:text-[16px]"
            >
              <span>Analyze Review</span>
            </Link>
            <Link
              href="/model-insights"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#F5F5F5]/45 bg-[#151719]/35 px-5 py-3 text-[15px] font-medium text-[#F5F5F5] transition-colors hover:border-[#F5F5F5] hover:bg-[#F5F5F5]/12 sm:text-[16px]"
            >
              <span>Model Insights</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
