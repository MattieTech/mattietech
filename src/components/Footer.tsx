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
 * Exact Lando Norris inspired Footer:
 * - Full-bleed Acid-Lime (#D2FF00) outer frame
 * - Notched Dark Carbon-Olive (#1E211B) centerpiece container with top-center convex tab
 *   and bottom chamfered cutouts exposing the lime legal bar
 * - Animated lime SVG signature stroke + mixed bold/serif statement
 * - Flanking PAGES & FOLLOW ON columns with staggered character-roll hovers
 * - Monochrome lime tech marquee + centered BUSINESS & INTERNSHIP ENQUIRIES CTA
 */
export default function Footer() {
  return (
    <footer className="relative bg-lime-acid text-olive pt-6 pb-5 px-3 sm:px-5 md:px-7 overflow-hidden">
      {/* Top-Center Convex Tab Notch (Lando Norris silhouette) */}
      <div className="max-w-[1320px] mx-auto relative">
        <div
          aria-hidden="true"
          className="mx-auto w-44 sm:w-64 h-6 rounded-t-[20px] bg-olive flex items-center justify-center"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-lime-acid">
            MATTIETECH // 2026
          </span>
        </div>

        {/* Main Dark Carbon-Olive Notched Container */}
        <div className="relative rounded-[22px] bg-olive text-bone bg-topo-dark px-6 sm:px-12 pt-12 sm:pt-16 pb-10 overflow-hidden shadow-2xl">
          {/* Top-Center Animated Lime Signature + Statement */}
          <div className="text-center max-w-2xl mx-auto">
            <motion.svg
              viewBox="0 0 240 60"
              fill="none"
              className="w-36 sm:w-44 h-12 mx-auto mb-3 text-lime-acid"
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

          {/* Flanking Multi-Column Link Groups (PAGES left, Center Emblem, FOLLOW ON right) */}
          <div className="grid md:grid-cols-3 gap-10 items-center my-12 sm:my-16">
            {/* Left: PAGES */}
            <div className="flex flex-col items-start space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-muted mb-2">
                PAGES
              </p>
              {PAGE_LINKS.map((link) => (
                <LandoTextLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  className="text-xl sm:text-2xl text-white hover:text-lime-acid"
                />
              ))}
              <div className="pt-2">
                <LandoTextLink
                  label="DOWNLOAD CV"
                  href={profile.resumeHref}
                  className="text-xl sm:text-2xl text-lime-acid hover:text-white"
                />
              </div>
            </div>

            {/* Center: Minimal Geometric Telemetry Medallion + Centered CTA */}
            <div className="flex flex-col items-center text-center gap-6">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-lime-acid/30 flex items-center justify-center bg-olive-raised/70">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-dashed border-lime-acid/40"
                />
                <div className="text-center">
                  <p className="font-caps text-6xl sm:text-7xl leading-none text-lime-acid">
                    MT
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-paper-muted mt-1">
                    4.85 CGPA · CUSTECH
                  </p>
                </div>
              </div>

              <LandoButton
                label="BUSINESS & INTERNSHIP ENQUIRIES"
                href={`mailto:${profile.email}`}
                variant="lime"
                cursorLabel="EMAIL"
              />
            </div>

            {/* Right: FOLLOW ON */}
            <div className="flex flex-col md:items-end space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-paper-muted mb-2">
                FOLLOW ON
              </p>
              {SOCIAL_LINKS.map((link) => (
                <LandoTextLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  target="_blank"
                  className="text-xl sm:text-2xl text-white hover:text-lime-acid"
                />
              ))}
            </div>
          </div>

          {/* Lower Monochrome Lime Tech & Identity Marquee */}
          <div className="pt-8 border-t border-paper/15">
            <VelocityMarquee
              text="NEXT.JS · REACT · DJANGO · PYTHON · POSTGRESQL · SUPABASE · GEMINI AI · AGENTIC SYSTEMS · CUSTECH · MATTIETECH ·"
              baseVelocity={-0.45}
              className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-lime-acid/75"
            />
          </div>
        </div>

        {/* Bottom Legal Bar directly on the #D2FF00 Acid-Lime Outer Frame */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-olive">
          <p>
            <strong className="font-bold">© {new Date().getFullYear()} {profile.name}.</strong> All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span>OSARA, KOGI STATE</span>
            <span>#100DAYSOFCODE</span>
            <span>#MATTIETECH</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
