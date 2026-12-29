"use client";

import { Briefcase, Users, GitBranch } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { MotionCard } from "./MotionPrimitives";
import { experiences, leadershipRoles, collaborationPillars } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 scroll-mt-16 bg-olive text-bone bg-topo-dark"
    >
      <div className="container-content">
        <SectionHeading
          icon={Briefcase}
          index="04"
          eyebrow="EXPERIENCE & LEADERSHIP"
          title="OPERATIONS & LEADERSHIP."
          description="Frontline telecom and payment experience with Airtel and SmartCash, paired with campus leadership."
          tone="olive"
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Column 1: Previous Professional Experience */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-lime-acid">
              <Briefcase size={14} />
              <span>・ PREVIOUS PROFESSIONAL EXPERIENCE</span>
            </div>

            {experiences.map((exp, i) => (
              <MotionCard
                key={exp.organization}
                delay={i * 0.06}
                spotlightColor="rgba(210, 255, 0, 0.13)"
                tilt={4.5}
                className="rounded-[14px] bg-olive-raised border border-paper/12 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-lime-acid">
                    {exp.period}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-paper/20 text-paper-muted">
                    {exp.type}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-bone">{exp.role}</h3>
                <p className="text-sm font-medium text-paper-muted mt-0.5">{exp.organization}</p>
                <p className="mt-3 text-sm text-paper-muted leading-relaxed">{exp.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-paper/10 pt-4">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs sm:text-sm text-paper-muted flex items-start gap-2"
                    >
                      <span className="text-lime-acid mt-0.5">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </MotionCard>
            ))}
          </div>

          {/* Column 2: Leadership & Hackathon */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blush">
              <Users size={14} />
              <span>・ LEADERSHIP &amp; COMMUNITY INVOLVEMENT</span>
            </div>

            {leadershipRoles.map((item, i) => (
              <MotionCard
                key={item.role + item.organization}
                delay={i * 0.06}
                spotlightColor="rgba(255, 171, 183, 0.14)"
                tilt={4.5}
                className="rounded-[14px] bg-olive-raised border border-paper/12 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-blush">
                    {item.period}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blush/15 text-blush">
                    {item.type}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-bone">{item.role}</h3>
                <p className="text-sm font-medium text-paper-muted mt-0.5">{item.organization}</p>
                <p className="mt-3 text-sm text-paper-muted leading-relaxed">{item.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-paper/10 pt-4">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs sm:text-sm text-paper-muted flex items-start gap-2"
                    >
                      <span className="text-lime-acid mt-0.5">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </MotionCard>
            ))}
          </div>
        </div>

        {/* Collaboration & Teamwork Pillars */}
        <div className="mt-14 pt-12 border-t border-paper/15">
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-lime-acid">
            <GitBranch size={14} />
            <span>・ COLLABORATION &amp; TEAMWORK</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {collaborationPillars.map((pillar, i) => (
              <MotionCard
                key={pillar.title}
                delay={i * 0.05}
                spotlightColor="rgba(210, 255, 0, 0.12)"
                tilt={5}
                className="rounded-[14px] bg-olive-raised border border-paper/10 p-5"
              >
                <p className="font-mono text-[10px] text-lime-acid mb-2">0{i + 1}</p>
                <h4 className="font-display font-semibold text-base text-bone">{pillar.title}</h4>
                <p className="mt-2 text-xs text-paper-muted leading-relaxed">{pillar.detail}</p>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
