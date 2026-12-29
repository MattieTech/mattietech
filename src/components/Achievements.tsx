"use client";

import { Award, ShieldCheck, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { CircularWipeBand, ElasticDivider, MotionCard } from "./MotionPrimitives";
import { achievements, certificates } from "@/lib/data";

// Signature HSMKRT /about Awards color-coded card palette
const CARD_PALETTES = [
  "bg-lime-acid text-olive",
  "bg-blush text-blush-crimson",
  "bg-mint text-olive",
  "bg-marigold text-espresso",
  "bg-bone text-espresso",
  "bg-tangerine text-black",
];

export default function Achievements() {
  return (
    <CircularWipeBand
      id="achievements"
      bgClass="bg-black"
      className="py-20 md:py-28 scroll-mt-16 bg-olive text-white"
    >
      <div className="container-content">
        <SectionHeading
          icon={Award}
          index="05"
          eyebrow="ACHIEVEMENTS & CREDENTIALS"
          title="VERIFIED MILESTONES."
          description="Academic standing, executive leadership, hackathon participation, and verified credentials."
          tone="black"
        />

        {/* Color-Coded Tactile Achievement Cards (hsmkrt1996.com /about Awards style) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {achievements.map((item, i) => (
            <MotionCard
              key={item.title}
              delay={i * 0.05}
              spotlightColor="rgba(255, 255, 255, 0.25)"
              tilt={5.5}
              className={`rounded-[14px] p-6 sm:p-7 card-tactile flex flex-col justify-between ${
                CARD_PALETTES[i % CARD_PALETTES.length]
              }`}
            >
              <div>
                <p className="font-caps text-6xl sm:text-7xl leading-[0.85] tracking-tight">
                  {item.metric}
                </p>
                <h3 className="font-display font-bold text-lg mt-3">{item.title}</h3>
                <p className="font-mono text-[10px] uppercase tracking-wider opacity-80 mt-1">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm opacity-90 leading-relaxed">{item.detail}</p>
              </div>
            </MotionCard>
          ))}
        </div>

        {/* Hairline-Divided Verified Technical Certificates Ledger */}
        <ElasticDivider stroke="rgba(130,130,130,0.45)" className="mb-4" />
        <div>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-lime-acid">
            <ShieldCheck size={15} />
            <span>・ VERIFIED CERTIFICATIONS</span>
          </div>

          <div className="divide-y divide-neutral-800 border-y border-neutral-800">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:bg-neutral-950 px-3 -mx-3 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-lime-acid text-olive">
                    {cert.badge}
                  </span>
                  <div>
                    <h4 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-lime-acid transition-colors">
                      {cert.name}
                    </h4>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 mt-0.5">
                      {cert.provider} · {cert.skills.join(" / ")}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-lime-acid shrink-0">
                  Verify Credential
                  <ExternalLink size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </CircularWipeBand>
  );
}
