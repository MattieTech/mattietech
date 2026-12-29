"use client";

import { motion } from "framer-motion";
import { GraduationCap, Users2, UserRound, Activity } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { MotionCard } from "./MotionPrimitives";
import { about, education, currentEngagement } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 scroll-mt-16 bg-bone text-espresso bg-topo-light"
    >
      <div className="container-content">
        <SectionHeading
          icon={UserRound}
          index="01"
          eyebrow="IDENTITY & CURRENT ENGAGEMENT"
          title="CODE, AI & LEADERSHIP."
          tone="bone"
        />

        {/* HSMKRT-inspired Editorial Statement + CUSTECH Education Card */}
        <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="space-y-5"
          >
            <p className="font-caps text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-tight text-espresso uppercase">
              <span className="font-mono text-[11px] tracking-[0.2em] align-middle mr-3 text-blush-crimson">
                ・ STORY
              </span>
              ENGINEERING PRACTICAL SOFTWARE WITH AGENTIC AI AND REAL-WORLD EXPERIENCE.
            </p>

            <div className="space-y-4 pt-3 border-t border-espresso/15">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-espresso-muted leading-relaxed text-[15px] sm:text-base"
                >
                  {p}
                </p>
              ))}
            </div>

            <dl className="grid sm:grid-cols-3 gap-6 pt-6 mt-4 border-t border-espresso/15">
              {about.focus.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-blush-crimson font-semibold">
                    ・ {f.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-espresso leading-snug">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* High-Contrast Carbon-Olive Education Telemetry Card */}
          <MotionCard
            delay={0.08}
            spotlightColor="rgba(210, 255, 0, 0.16)"
            tilt={5}
            className="rounded-[14px] bg-olive text-bone p-7 sm:p-8 card-tactile"
          >
            <div className="flex items-center justify-between gap-2 pb-5 border-b border-paper/15">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={18} className="text-lime-acid" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-lime-acid">
                  EDUCATION // CUSTECH
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-lime-acid text-olive font-semibold">
                {education.standing}
              </span>
            </div>

            <div className="pt-6">
              <p className="font-display font-bold text-xl leading-snug">{education.program}</p>
              <p className="text-sm text-paper-muted mt-1">{education.school}</p>
              <p className="text-xs font-mono uppercase tracking-wider text-paper-muted mt-0.5">
                {education.campus}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-paper/15">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-muted">
                  CURRENT LEVEL
                </p>
                <p className="mt-1 font-caps text-5xl leading-none text-bone">
                  {education.level}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-muted">
                  CGPA
                </p>
                <p className="mt-1 font-caps text-5xl leading-none text-lime-acid">
                  {education.cgpa}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-paper/15 flex gap-3">
              <Users2 size={18} className="text-lime-acid shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-bone">{education.role}</p>
                <p className="text-xs text-paper-muted mt-1 leading-relaxed">
                  {education.roleDetail}
                </p>
              </div>
            </div>
          </MotionCard>
        </div>

        {/* Current Professional & Academic Engagement */}
        <div className="mt-16 pt-12 border-t border-espresso/15">
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-espresso-muted">
            <Activity size={14} className="text-blush-crimson" />
            <span>・ CURRENT PROFESSIONAL &amp; ACADEMIC ENGAGEMENT</span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {currentEngagement.map((item, i) => (
              <MotionCard
                key={item.title}
                delay={i * 0.06}
                spotlightColor="rgba(211, 34, 84, 0.12)"
                tilt={5}
                className="rounded-[14px] bg-white text-espresso p-6 card-tactile flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso-muted">
                      {item.org}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-lime-acid text-olive font-semibold">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-espresso">{item.title}</h4>
                  <p className="mt-2 text-sm text-espresso-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
