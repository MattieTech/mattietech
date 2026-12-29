"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { Layers } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { LandoButton } from "./MotionPrimitives";

const STAGE_THEMES = [
  { bg: "#1E211B", accent: "#D2FF00" },
  { bg: "#131C1E", accent: "#9DD5D6" },
  { bg: "#26121A", accent: "#FFABB7" },
  { bg: "#1B1E17", accent: "#FFD955" },
];

/**
 * Individual continuously scroll-scrubbed slide (restores the original 3-project cinema reel
 * feel with giant gliding background typography, foreground stroke echo, 3D scale parallax,
 * and a high-contrast solid caption dock so text is 100% readable on all 11 projects).
 */
function CinemaSlide({
  project,
  index,
  total,
  progress,
  isActive,
  accent,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActive: boolean;
  accent: string;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = (index + 1) * seg;
  const fadeInEnd = Math.min(end, start + seg * 0.22);
  const fadeOutStart = Math.max(start, end - seg * 0.22);

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, fadeOutStart, end]
      : index === total - 1
        ? [start - seg * 0.08, fadeInEnd, 1]
        : [start - seg * 0.08, fadeInEnd, fadeOutStart, end],
    index === 0 ? [1, 1, 0] : index === total - 1 ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const scale = useTransform(
    progress,
    [Math.max(0, start - seg * 0.1), start + seg * 0.5, Math.min(1, end + seg * 0.1)],
    [0.84, 1, 0.88]
  );

  const y = useTransform(
    progress,
    [Math.max(0, start - seg * 0.1), start + seg * 0.5, Math.min(1, end + seg * 0.1)],
    [36, 0, -36]
  );

  // Giant background & foreground stroke typography gliding continuously with scroll
  const textX = useTransform(
    progress,
    [Math.max(0, start - seg * 0.15), Math.min(1, end + seg * 0.15)],
    index % 2 === 0 ? ["16%", "-18%"] : ["-16%", "18%"]
  );

  return (
    <motion.div
      style={{ opacity, pointerEvents: isActive ? "auto" : "none" }}
      className="absolute inset-0 flex items-center justify-center px-4 sm:px-10"
    >
      {/* Giant Kinetic Technical Typography BEHIND the Visual */}
      <motion.p
        style={{ x: textX }}
        aria-hidden="true"
        className="pointer-events-none absolute whitespace-nowrap font-caps text-[24vw] sm:text-[17vw] leading-none text-paper/[0.11] select-none"
      >
        {project.name.toUpperCase()} · {project.acronym}
      </motion.p>

      {/* Centerpiece Morphing Cinema Card + Solid High-Contrast Dock */}
      <motion.div
        style={{ scale, y }}
        data-cursor="VIEW"
        className="relative z-10 w-[90vw] max-w-[820px] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.65)] border border-paper/20 bg-[#11130F] flex flex-col"
      >
        {/* Top Visual Preview */}
        <div className="relative w-full aspect-[16/9] max-h-[44vh] bg-[#0B0D0A] overflow-hidden">
          {project.preview ? (
            <Image
              src={project.preview}
              alt={`${project.name} live preview`}
              fill
              sizes="(min-width: 768px) 820px, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="w-full h-full p-6 sm:p-10 flex flex-col justify-between bg-[#141712] bg-topo-dark">
              <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
                <span style={{ color: accent }} className="inline-flex items-center gap-2">
                  <Layers size={13} />
                  {project.category} // SPEC
                </span>
                <span className="text-paper-muted">{project.status}</span>
              </div>
              <div>
                <p className="font-caps text-6xl sm:text-8xl leading-[0.84] text-white">
                  {project.acronym}
                </p>
                <p className="font-mono text-xs text-paper-muted mt-2">
                  {project.repoNote || "System architecture in development"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Solid High-Contrast Telemetry Caption Dock (100% Readable!) */}
        <div className="p-5 sm:p-6 bg-[#11130F] border-t border-paper/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                style={{ color: accent }}
                className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-bold"
              >
                ・ {String(index + 1).padStart(2, "0")} / {project.category}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-[4px] bg-lime-acid text-olive font-bold">
                {project.status}
              </span>
            </div>
            <h3 className="font-caps text-4xl sm:text-5xl leading-[0.88] text-white tracking-tight">
              {project.name}
            </h3>
            <p className="text-xs sm:text-sm text-bone/90 mt-1.5 max-w-lg line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {project.demo && (
              <LandoButton
                label="OPEN LIVE"
                href={project.demo}
                target="_blank"
                variant="lime"
                className="py-2.5 px-4"
                cursorLabel="LIVE"
              />
            )}
            {project.github && (
              <LandoButton
                label="GITHUB"
                href={project.github}
                target="_blank"
                variant="outlineLight"
                className="py-2.5 px-4"
                cursorLabel="CODE"
              />
            )}
          </div>
        </div>
      </motion.div>

      {/* Giant Subtle Foreground Stroke Outline Echo */}
      <motion.p
        style={{ x: textX, WebkitTextStroke: `1px ${accent}38` }}
        aria-hidden="true"
        className="pointer-events-none absolute z-20 whitespace-nowrap font-caps text-[24vw] sm:text-[17vw] leading-none text-transparent select-none"
      >
        {project.name.toUpperCase()}
      </motion.p>
    </motion.div>
  );
}

/**
 * Full-viewport pinned scroll-scrubbed cinema reel featuring ALL 11 audited projects.
 */
export default function PinnedShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setActiveIndex(idx);
  });

  const orbRotate = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const orbReverse = useTransform(scrollYProgress, [0, 1], [0, -320]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const theme = STAGE_THEMES[activeIndex % STAGE_THEMES.length];

  function jumpToProject(idx: number) {
    setActiveIndex(idx);
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const targetY = top + ((idx + 0.35) / total) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  return (
    <section
      aria-label="All projects cinema reel"
      ref={trackRef}
      style={{ height: `${total * 62}vh` }}
      className="relative bg-olive text-bone"
    >
      <motion.div
        animate={{ backgroundColor: theme.bg }}
        transition={{ duration: 0.65, ease: [0.65, 0.05, 0, 1] }}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Animated Scroll-Reactive Topographic & Orbiting Ring Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ y: gridY }}
            className="absolute -inset-24 bg-topo-dark opacity-90"
          />
          <motion.div
            key={activeIndex}
            initial={{ scale: 0.2, opacity: 0.35 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: theme.accent }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55vmax] h-[55vmax] rounded-full"
          />
          <motion.div
            style={{ rotate: orbRotate }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[82vmin] h-[82vmin] rounded-full border border-paper/10"
          >
            <span
              style={{ backgroundColor: theme.accent }}
              className="absolute -top-2 left-1/2 w-3.5 h-3.5 rounded-full"
            />
          </motion.div>
          <motion.div
            style={{ rotate: orbReverse }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[112vmin] h-[112vmin] rounded-full border border-dashed border-paper/[0.07]"
          />
        </div>

        {/* Top HUD Bar */}
        <div className="container-content relative z-30 pt-20 sm:pt-24 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-paper-muted">
          <span>・ ALL PROJECTS REEL // SCROLL TO SCRUB</span>
          <span style={{ color: theme.accent }} className="font-bold">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Continuous Scroll-Scrubbed 11-Slide Stage */}
        <div className="relative flex-1 w-full flex items-center justify-center">
          {projects.map((project, i) => (
            <CinemaSlide
              key={project.id}
              project={project}
              index={i}
              total={total}
              progress={scrollYProgress}
              isActive={i === activeIndex}
              accent={STAGE_THEMES[i % STAGE_THEMES.length].accent}
            />
          ))}
        </div>

        {/* Bottom Scrubbing Rail + Interactive 01..11 Jump Pills */}
        <div className="container-content relative z-30 pb-6 sm:pb-8">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3">
            {projects.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  className={`shrink-0 rounded-[6px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-lime-acid text-olive font-bold"
                      : "bg-olive-raised/80 text-paper-muted border border-paper/15 hover:text-white hover:border-lime-acid/60"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} {p.acronym}
                </button>
              );
            })}
          </div>
          <div className="h-[2px] w-full bg-paper/15 overflow-hidden rounded-full">
            <motion.div style={{ width: progressBarWidth }} className="h-full bg-lime-acid" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
