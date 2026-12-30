"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";
import DownloadResumeButton from "./DownloadResumeButton";
import HeroCanvas from "./HeroCanvas";
import { BlockWipeReveal, ElasticDivider, LandoButton } from "./MotionPrimitives";
import { profile, heroTelemetry } from "@/lib/data";

const CYCLING_ROLES = [
  "& Agentic AI Builder",
  "& Full-Stack Architect",
  "& AI Systems Engineer",
  "& Student Leader",
];

export default function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [timecode, setTimecode] = useState("00:00:00");

  // Live idle video-reel animations: cycling role ticker + ticking cinema timecode
  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 3000);

    const start = Date.now();
    const clockTimer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, "0");
      const secs = String(elapsed % 60).padStart(2, "0");
      const frames = String(Math.floor((Date.now() % 1000) / 41)).padStart(2, "0");
      setTimecode(`${mins}:${secs}:${frames}`);
    }, 80);

    return () => {
      clearInterval(roleTimer);
      clearInterval(clockTimer);
    };
  }, []);

  // Sticky 150vh Cinema Scroll-Out Stage (physically splits & zooms the hero like a film title sequence)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end start"],
  });

  const line1X = useTransform(scrollYProgress, [0, 0.75], ["0%", "-18%"]);
  const line2X = useTransform(scrollYProgress, [0, 0.75], ["0%", "18%"]);
  const line3Scale = useTransform(scrollYProgress, [0, 0.75], [1, 1.08]);
  const heroOpacity = useTransform(scrollYProgress, [0.45, 0.92], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.06]);
  const circleTopScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.95]);
  const circleTopY = useTransform(scrollYProgress, [0, 0.85], [0, -160]);
  const cardY = useTransform(scrollYProgress, [0, 0.8], [0, -180]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.8], [-5, 16]);
  const telemetryY = useTransform(scrollYProgress, [0, 0.75], [0, 70]);

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative h-[145vh] bg-olive text-bone"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-6 sm:pt-24 sm:pb-10">
        {/* 60fps Always-Alive Video-Grade Canvas (3D flying grid, particles, gyro rings, scan beam) */}
        <HeroCanvas />

        {/* Subtle Cinema Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,12,9,0.68)_100%)]"
        />

        {/* Scroll-Exploding Accent Geometric Ring */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ y: circleTopY, scale: circleTopScale }}
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[18vw] -right-[10vw] w-[58vw] h-[58vw] min-w-[300px] min-h-[300px] rounded-full border border-dashed border-lime-acid/30 bg-lime-acid/[0.06]"
          />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="container-content relative z-10 my-auto py-3 will-change-transform"
        >
          {/* Top Live Film-Reel Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 pb-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-paper-muted"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blush-crimson animate-pulse shrink-0" />
              <span>REC {timecode}</span>
            </div>
            <div>
              <span className="text-lime-acid">・ ALIAS:</span> MATTIETECH
            </div>
            <div className="hidden sm:block">
              <span className="text-lime-acid">・ BASE:</span> OSARA, NIGERIA
            </div>
            <div className="text-lime-acid text-right sm:text-left">● OPEN FOR INTERNSHIPS</div>
          </motion.div>

          <ElasticDivider stroke="rgba(210,255,0,0.28)" className="-my-3" />

          {/* Monumental Stacked Poster Headline with Opposing Scroll Split-Curtain */}
          <div className="relative py-4 sm:py-6">
            <h1 className="font-caps uppercase tracking-[-0.01em] leading-[0.86] text-bone">
              <motion.span
                style={{ x: line1X }}
                className="block text-[19vw] sm:text-[14vw] lg:text-[11.8vw] border-b border-paper/15 pb-2 will-change-transform"
              >
                <BlockWipeReveal barColor="#D2FF00" delay={0.08}>
                  FOLIO OF <span className="text-lime-acid">MATTHEW ALIU</span>
                </BlockWipeReveal>
              </motion.span>

              <motion.span
                style={{ x: line2X }}
                className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-7 border-b border-paper/15 py-2 xl:pr-[265px] will-change-transform"
              >
                <BlockWipeReveal barColor="#D2FF00" delay={0.2}>
                  <span className="text-[15.5vw] sm:text-[11vw] lg:text-[9.6vw]">
                    SOFTWARE ENGINEER
                  </span>
                </BlockWipeReveal>

                {/* Live Cycling Editorial Serif Role Flip (Always Alive When Idle!) */}
                <span className="relative inline-flex text-2xl sm:text-5xl lg:text-6xl h-[1.28em] overflow-hidden align-baseline">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={CYCLING_ROLES[roleIdx]}
                      initial={{ y: "110%", opacity: 0, skewY: 4 }}
                      animate={{ y: "0%", opacity: 1, skewY: 0 }}
                      exit={{ y: "-110%", opacity: 0, skewY: -4 }}
                      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                      className="font-serif italic normal-case leading-[1.18] text-lime-acid font-normal tracking-normal inline-block"
                    >
                      {CYCLING_ROLES[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.span>

              <motion.span
                style={{ scale: line3Scale }}
                className="flex flex-wrap items-center justify-between gap-3 pt-2.5 origin-left will-change-transform"
              >
                <BlockWipeReveal barColor="#D2FF00" delay={0.35}>
                  <span className="text-[12vw] sm:text-[8vw] lg:text-[7vw] text-paper/90">
                    CUSTECH 200L · 4.85 CGPA
                  </span>
                </BlockWipeReveal>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-paper-muted max-w-xs leading-relaxed">
                  ・ FULL-STACK ENGINEERING, AGENTIC WORKFLOWS, REAL EXECUTION.
                </span>
              </motion.span>
            </h1>

            {/* Signature Levitating + Draggable Blush-Pink Card (Always Breathing on Desktop) */}
            <motion.div
              style={{ y: cardY, rotate: cardRotate }}
              drag
              dragConstraints={{ top: -90, left: -160, right: 120, bottom: 90 }}
              dragElastic={0.2}
              whileHover={{ rotate: 0, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.3 }}
              data-cursor="DRAG"
              className="hidden xl:block absolute right-4 top-3 cursor-grab active:cursor-grabbing select-none"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col justify-between w-[240px] h-[268px] rounded-[14px] bg-blush text-blush-crimson p-5 card-tactile"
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

                <p className="font-caps text-[78px] leading-[0.75] text-blush-crimson -mb-2">
                  MATTIETECH
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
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
        </motion.div>

        {/* Bottom Verified Telemetry Strip + Pulsing Scroll Prompt */}
        <motion.div
          style={{ y: telemetryY, opacity: heroOpacity }}
          className="container-content relative z-10 pt-3 will-change-transform"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4 border-t border-paper/15">
            {heroTelemetry.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.38 + idx * 0.06 }}
                className="relative overflow-hidden rounded-xl bg-olive-raised/90 border border-paper/10 px-3.5 py-2.5 sm:px-4 sm:py-3"
              >
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    repeatDelay: 2.5 + idx * 0.9,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-lime-acid/10 to-transparent"
                />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-acid">
                  ・ {item.label}
                </p>
                <p className="font-display font-bold text-base sm:text-xl text-bone mt-0.5">
                  {item.value}
                </p>
                <p className="font-mono text-[10px] text-paper-muted mt-0.5 leading-snug">
                  {item.sub}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-lime-acid/85">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓ SCROLL TO PLAY REEL ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
