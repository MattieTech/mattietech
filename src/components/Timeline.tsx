"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Route } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { MotionCard } from "./MotionPrimitives";
import { timeline, type Milestone } from "@/lib/data";

const FILTERS: Array<"All" | Milestone["category"]> = [
  "All",
  "Experience",
  "Education",
  "Engineering",
  "Leadership",
];

export default function Timeline() {
  const [filter, setFilter] = useState<"All" | Milestone["category"]>("All");
  const filmstripRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const items = filter === "All" ? timeline : timeline.filter((m) => m.category === filter);

  // Desktop scroll-scrubbed horizontal filmstrip (landonorris.com + hsmkrt1996.com)
  const { scrollYProgress } = useScroll({
    target: filmstripRef,
    offset: ["start start", "end end"],
  });

  // Mobile scroll-scrubbed vertical spine progress
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileTrackRef,
    offset: ["start 0.75", "end 0.85"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"]);
  const railWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="timeline"
      className="scroll-mt-16 bg-bone text-espresso bg-topo-light"
    >
      {/* Desktop Sticky Horizontal Filmstrip */}
      <div
        ref={filmstripRef}
        className="hidden lg:block relative h-[220vh]"
      >
        <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden">
          <div className="container-content">
            <SectionHeading
              icon={Route}
              index="06"
              eyebrow="TIMELINE"
              title="THE JOURNEY."
              description="Scroll to glide through key milestones from telecom operations to software engineering and AI."
              tone="bone"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    data-cursor="FILTER"
                    className={`rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                      filter === cat
                        ? "bg-espresso text-lime-acid font-semibold"
                        : "border border-espresso/20 text-espresso-muted hover:border-espresso bg-white/70"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso-muted">
                SCROLL TO SCRUB TIMELINE →
              </span>
            </div>
          </div>

          <div className="pl-10 overflow-hidden">
            <motion.div style={{ x }} className="flex gap-6 w-max pr-32">
              {items.map((m, i) => (
                <MotionCard
                  key={m.title}
                  delay={i * 0.04}
                  spotlightColor="rgba(211, 34, 84, 0.12)"
                  tilt={5}
                  className="w-[380px] shrink-0 rounded-[14px] bg-white text-espresso p-7 card-tactile flex flex-col justify-between min-h-[250px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-blush-crimson font-semibold">
                        ・ {m.period}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-bone text-espresso">
                        {m.category}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-espresso leading-snug">
                      {m.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-espresso-muted leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                  <p className="font-caps text-5xl leading-none text-espresso/12 mt-4">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </MotionCard>
              ))}
            </motion.div>
          </div>

          <div className="container-content mt-10">
            <div className="h-[2px] w-full bg-espresso/15 rounded-full overflow-hidden">
              <motion.div style={{ width: railWidth }} className="h-full bg-blush-crimson" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Timeline (Zero Horizontal Overflow) */}
      <div className="lg:hidden py-20">
        <div className="container-content">
          <SectionHeading
            icon={Route}
            index="06"
            eyebrow="TIMELINE"
            title="THE JOURNEY."
            description="Key milestones from telecom operations to software engineering and AI."
            tone="bone"
          />

          <div className="flex flex-wrap gap-2 mb-8">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-colors ${
                  filter === cat
                    ? "bg-espresso text-lime-acid font-semibold"
                    : "border border-espresso/20 text-espresso-muted bg-white/70"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={mobileTrackRef} className="relative pl-7">
            <div className="absolute left-[6px] top-2 bottom-2 w-[2px] bg-espresso/15 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleY: mobileProgress, transformOrigin: "top" }}
                className="w-full h-full bg-blush-crimson"
              />
            </div>
            <div className="space-y-5">
              {items.map((m, i) => (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, x: -18, scale: 0.96 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  whileTap={{ scale: 0.98 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-[14px] bg-white text-espresso p-5 card-tactile"
                >
                  <span className="absolute -left-7 top-6 w-3.5 h-3.5 rounded-full bg-lime-acid border-2 border-espresso" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blush-crimson font-semibold">
                    ・ {m.period} / {m.category}
                  </p>
                  <h3 className="font-display font-bold text-lg mt-1">{m.title}</h3>
                  <p className="mt-1.5 text-sm text-espresso-muted leading-relaxed">
                    {m.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
