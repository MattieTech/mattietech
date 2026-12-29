"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";
import DownloadResumeButton from "./DownloadResumeButton";
import HeroCanvas from "./HeroCanvas";
import { BlockWipeReveal, ElasticDivider, LandoButton } from "./MotionPrimitives";
import { profile, heroTelemetry } from "@/lib/data";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven parallax geometry (hsmkrt1996.com + landonorris.com)
  const circleTopY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const circleTopScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const circleLeftY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] bg-olive text-bone bg-topo-dark overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-14 flex flex-col justify-between"
    >
      {/* 60fps Interactive Flowing Topographical & Liquid Canvas */}
      <HeroCanvas />

      {/* Parallax Bleeding Geometric Circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ y: circleTopY, scale: circleTopScale }}
          className="absolute -top-[18vw] -right-[10vw] w-[62vw] h-[62vw] min-w-[340px] min-h-[340px] rounded-full bg-lime-acid/[0.13] border border-lime-acid/25"
        />
        <motion.div
          style={{ y: circleLeftY }}
          className="absolute top-[16vh] -left-[14vw] w-[70vw] h-[70vw] min-w-[380px] min-h-[380px] rounded-full bg-olive-raised/75 border border-paper/[0.06]"
        />
      </div>

      <div className="container-content relative z-10 my-auto py-6">
        {/* Micro-spec telemetry strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-paper-muted"
        >
          <div>
            <span className="text-lime-acid">・ AUTHOR:</span> MATTHEW ALIU
          </div>
          <div>
            <span className="text-lime-acid">・ ALIAS:</span> MATTIETECH
          </div>
          <div>
            <span className="text-lime-acid">・ BASE:</span> OSARA, NIGERIA
          </div>
          <div className="text-lime-acid">● OPEN FOR INTERNSHIPS</div>
        </motion.div>

        <ElasticDivider stroke="rgba(240,239,235,0.16)" className="-my-3" />

        {/* Monumental Stacked Poster Headline with Lando Block-Wipe Reveals */}
        <motion.div style={{ y: headlineY }} className="relative py-5 sm:py-8">
          <h1 className="font-caps uppercase tracking-[-0.01em] leading-[0.86] text-bone">
            <span className="block text-[20vw] sm:text-[14.5vw] lg:text-[12.2vw] border-b border-paper/15 pb-2">
              <BlockWipeReveal barColor="#D2FF00" delay={0.1}>
                FOLIO OF <span className="text-lime-acid">MATTHEW ALIU</span>
              </BlockWipeReveal>
            </span>

            <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-8 border-b border-paper/15 py-2 xl:pr-[275px]">
              <BlockWipeReveal barColor="#D2FF00" delay={0.22}>
                <span className="text-[16vw] sm:text-[11.5vw] lg:text-[10vw]">
                  SOFTWARE ENGINEER
                </span>
              </BlockWipeReveal>
              <BlockWipeReveal barColor="#FFABB7" delay={0.34}>
                <span className="font-serif italic normal-case text-3xl sm:text-5xl lg:text-6xl text-lime-acid font-normal tracking-normal">
                  &amp; Agentic AI Builder
                </span>
              </BlockWipeReveal>
            </span>

            <span className="flex flex-wrap items-center justify-between gap-4 pt-3">
              <BlockWipeReveal barColor="#D2FF00" delay={0.44}>
                <span className="text-[13vw] sm:text-[8.5vw] lg:text-[7.5vw] text-paper/85">
                  CUSTECH 200L · 4.85 CGPA
                </span>
              </BlockWipeReveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted max-w-xs leading-relaxed">
                ・ FULL-STACK ENGINEERING, AGENTIC WORKFLOWS, REAL EXECUTION.
              </span>
            </span>
          </h1>

          {/* Signature Draggable Blush-Pink Card (hsmkrt1996.com) */}
          <motion.div
            style={{ y: cardY }}
            drag
            dragConstraints={{ top: -90, left: -160, right: 120, bottom: 90 }}
            dragElastic={0.2}
            whileHover={{ rotate: 0, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, rotate: -7, y: 24 }}
            animate={{ opacity: 1, rotate: -5, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.35 }}
            data-cursor="DRAG"
            className="hidden xl:flex flex-col justify-between absolute right-4 top-4 w-[245px] h-[275px] rounded-[14px] bg-blush text-blush-crimson p-5 card-tactile cursor-grab active:cursor-grabbing select-none"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-body font-bold text-sm uppercase tracking-wider text-white">
                  ・ ABOUT ME
                </span>
                <a
                  href="#about"
                  aria-label="Jump to About section"
                  data-cursor="JUMP"
                  className="w-7 h-7 rounded-full bg-white text-blush-crimson grid place-items-center hover:bg-lime-acid hover:text-olive transition-colors"
                >
                  <ArrowDownRight size={14} />
                </a>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider leading-relaxed text-blush-crimson">
                200L SOFTWARE ENGINEERING · NACOS PUBLICITY DIRECTOR. DRAG OR THROW THIS CARD.
              </p>
            </div>

            <p className="font-caps text-[80px] leading-[0.75] text-blush-crimson -mb-2">
              MATTIETECH
            </p>
          </motion.div>
        </motion.div>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-5 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <LandoButton label="VIEW PROJECTS" href="#projects" variant="lime" cursorLabel="VIEW" />
            <div data-cursor="GET CV">
              <DownloadResumeButton variant="secondary" label="DOWNLOAD CV" />
            </div>
            <LandoButton label="CONTACT" href="#contact" variant="outlineLight" cursorLabel="SAY HI" />
          </div>

          <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-widest text-paper-muted">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-1.5 hover:text-lime-acid transition-colors"
            >
              <Github size={14} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-1.5 hover:text-lime-acid transition-colors"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
            <a
              href={profile.twitter}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="hover:text-lime-acid transition-colors"
            >
              X ↗
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Verified Telemetry Strip */}
      <div className="container-content relative z-10 pt-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5 border-t border-paper/15">
          {heroTelemetry.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + idx * 0.06 }}
              className="rounded-xl bg-olive-raised/90 border border-paper/10 px-4 py-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-acid">
                ・ {item.label}
              </p>
              <p className="font-display font-bold text-lg sm:text-xl text-bone mt-0.5">
                {item.value}
              </p>
              <p className="font-mono text-[10px] text-paper-muted mt-0.5 leading-snug">
                {item.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
