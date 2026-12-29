"use client";

import { useState } from "react";
import { Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { MotionCard } from "./MotionPrimitives";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  const [filter, setFilter] = useState<"all" | "active" | "developing">("all");

  return (
    <section
      id="skills"
      className="py-24 md:py-32 scroll-mt-16 bg-olive text-bone bg-topo-dark"
    >
      <div className="container-content">
        <SectionHeading
          icon={Code2}
          index="02"
          eyebrow="SKILLS & AGENTIC STACK"
          title="CODE, DATA & AI."
          description="Active production tools separated from areas I am currently deepening."
          tone="olive"
        />

        {/* Legend & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-paper-muted">
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-lime-acid" />
              Actively Using
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full border border-blush bg-blush/20" />
              Developing / Expanding
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-paper/15 p-1 bg-olive-raised">
            {(
              [
                { id: "all", label: "All" },
                { id: "active", label: "Active Stack" },
                { id: "developing", label: "Developing" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors ${
                  filter === tab.id
                    ? "bg-lime-acid text-olive font-semibold"
                    : "text-paper-muted hover:text-bone"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Meaningful Category Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((group, i) => {
            const visibleItems =
              filter === "all" ? group.items : group.items.filter((item) => item.tier === filter);

            return (
              <MotionCard
                key={group.category}
                delay={i * 0.06}
                spotlightColor="rgba(210, 255, 0, 0.14)"
                tilt={4.5}
                className="rounded-[14px] bg-olive-raised border border-paper/12 p-6 sm:p-7"
              >
                <div className="pb-4 mb-5 border-b border-paper/10 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime-acid">
                      ・ 0{i + 1} // {group.category}
                    </p>
                    <p className="text-xs text-paper-muted mt-1">{group.subtitle}</p>
                  </div>
                  <span className="font-caps text-3xl text-paper/30 leading-none">
                    {String(visibleItems.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visibleItems.map((skill) => {
                    const isActive = skill.tier === "active";
                    return (
                      <span
                        key={skill.name}
                        title={isActive ? "Actively used in projects" : "Currently developing"}
                        className={`inline-flex items-center gap-2 text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                          isActive
                            ? "border-paper/20 bg-olive text-bone"
                            : "border-blush/40 bg-blush/10 text-blush"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            isActive ? "bg-lime-acid" : "bg-blush"
                          }`}
                        />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </MotionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
