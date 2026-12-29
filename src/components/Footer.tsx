"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { LandoButton, LandoTextLink, VelocityMarquee } from "./MotionPrimitives";

const PAGE_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "WORKS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "AWARDS", href: "#achievements" },
];

const SOCIAL_LINKS = [
  { label: "GITHUB", href: profile.github },
  { label: "LINKEDIN", href: profile.linkedin },
  { label: "X / TWITTER", href: profile.twitter },
  { label: "YOUTUBE", href: profile.youtube },
  { label: "INSTAGRAM", href: profile.instagram },
  { label: "TIKTOK", href: profile.tiktok },
];

/**
 * Exact Lando Norris inspired Footer — responsive across 320px mobile through desktop.
 */
export default function Footer() {
  return (
    <footer className="relative bg-lime-acid text-olive pt-5 pb-6 px-2.5 sm:px-5 md:px-7 overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative">
        {/* Top-Center Convex Tab Notch */}
        <div
          aria-hidden="true"
          className="mx-auto w-44 sm:w-64 h-6 rounded-t-[18px] bg-olive flex items-center justify-center"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-lime-acid">
            MATTIETECH // 2026
          </span>
        </div>

        {/* Main Dark Carbon-Olive Notched Container */}
        <div className="relative rounded-[20px] sm:rounded-[22px] bg-olive text-bone bg-topo-dark px-5 sm:px-10 md:px-12 pt-10 sm:pt-16 pb-8 sm:pb-10 overflow-hidden shadow-2xl">
          {/* Top-Center Animated Lime Signature + Statement */}
          <div className="text-center max-w-2xl mx-auto">
            <motion.svg
              viewBox="0 0 240 60"
              fill="none"
              className="w-32 sm:w-44 h-11 sm:h-12 mx-auto mb-3 text-lime-acid"
              aria-hidden="true"
            >
              <motion.path
                d="M14 44 C 24 12, 34 12, 42 40 C 50 14, 62 14, 70 42 C 84 36, 98 20, 114 38 C 128 18, 146 18, 158 38 C 174 34, 194 22, 226 30"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, ease: [0.65, 0.05, 0, 1] }}
              />
            </motion.svg>

            <h2 className="font-display font-bold uppercase text-3xl sm:text-5xl md:text-[3.4rem] leading-[0.98] tracking-tight text-white">
              ALWAYS{" "}
              <span className="font-serif italic font-normal text-lime-acid normal-case">
                building
              </span>{" "}
              THE{" "}
              <span className="font-serif italic font-normal text-lime-acid normal-case">
                future.
              </span>
            </h2>
          </div>

          {/* Responsive Links + Center Medallion (2-col links + centered medallion on mobile; 3-col flanking on md+) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 items-start md:items-center my-10 sm:my-14 md:my-16">
            {/* Left: PAGES */}
            <div className="flex flex-col items-start space-y-2 order-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-muted mb-1.5">
                PAGES
              </p>
              {PAGE_LINKS.map((link) => (
                <LandoTextLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  className="text-base sm:text-xl md:text-2xl text-white hover:text-lime-acid"
                />
              ))}
              <div className="pt-1.5">
                <LandoTextLink
                  label="DOWNLOAD CV"
                  href={profile.resumeHref}
                  className="text-base sm:text-xl md:text-2xl text-lime-acid hover:text-white"
                />
              </div>
            </div>

            {/* Center: Telemetry Medallion + Contained CTA (full-width centered row below links on mobile, middle col on md+) */}
            <div className="col-span-2 md:col-span-1 order-3 md:order-2 flex flex-col items-center text-center gap-5 pt-4 md:pt-0 border-t border-paper/10 md:border-t-0">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full border border-lime-acid/30 flex items-center justify-center bg-olive-raised/70">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-dashed border-lime-acid/40"
                />
                <div className="text-center">
                  <p className="font-caps text-5xl sm:text-6xl md:text-7xl leading-none text-lime-acid">
                    MT
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-paper-muted mt-1">
                    4.85 CGPA · CUSTECH
                  </p>
                </div>
              </div>

              <LandoButton
                label="WORK & INTERNSHIPS"
                href={`mailto:${profile.email}`}
                variant="lime"
                cursorLabel="EMAIL"
                className="max-w-full px-4 sm:px-5 py-3 text-[10px] sm:text-[11px]"
              />
            </div>

            {/* Right: FOLLOW ON */}
            <div className="flex flex-col items-end space-y-2 order-2 md:order-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-muted mb-1.5">
                FOLLOW ON
              </p>
              {SOCIAL_LINKS.map((link) => (
                <LandoTextLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  target="_blank"
                  className="text-base sm:text-xl md:text-2xl text-white hover:text-lime-acid"
                />
              ))}
            </div>
          </div>

          {/* Lower Slow Monochrome Lime Tech Marquee */}
          <div className="pt-6 sm:pt-8 border-t border-paper/15 overflow-hidden">
            <VelocityMarquee
              text="NEXT.JS · REACT · DJANGO · PYTHON · POSTGRESQL · SUPABASE · GEMINI AI · AGENTIC SYSTEMS · CUSTECH · MATTIETECH ·"
              baseVelocity={-0.45}
              className="font-mono text-[11px] sm:text-sm uppercase tracking-[0.2em] text-lime-acid/75"
            />
          </div>
        </div>

        {/* Bottom Legal Bar directly on the #D2FF00 Acid-Lime Outer Frame */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 pb-28 sm:pb-0 px-2 text-center sm:text-left font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-olive">
          <p>
            <strong className="font-bold">© {new Date().getFullYear()} {profile.name}.</strong> All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>OSARA, KOGI STATE</span>
            <span>#100DAYSOFCODE</span>
            <span>#MATTIETECH</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
