"use client";

import type { LucideIcon } from "lucide-react";
import { BlockWipeReveal, ElasticDivider } from "./MotionPrimitives";

type Tone = "bone" | "olive" | "black" | "blush";

export default function SectionHeading({
  icon: Icon,
  index,
  eyebrow,
  title,
  description,
  tone = "bone",
}: {
  icon?: LucideIcon;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
  tone?: Tone;
}) {
  const colors: Record<
    Tone,
    { eyebrow: string; title: string; desc: string; bar: string; stroke: string }
  > = {
    bone: {
      eyebrow: "text-espresso-muted",
      title: "text-espresso",
      desc: "text-espresso-muted",
      bar: "#D2FF00",
      stroke: "rgba(48, 44, 26, 0.25)",
    },
    olive: {
      eyebrow: "text-lime-acid",
      title: "text-bone",
      desc: "text-paper-muted",
      bar: "#D2FF00",
      stroke: "rgba(240, 239, 235, 0.22)",
    },
    black: {
      eyebrow: "text-lime-acid",
      title: "text-white",
      desc: "text-neutral-400",
      bar: "#D2FF00",
      stroke: "rgba(130, 130, 130, 0.55)",
    },
    blush: {
      eyebrow: "text-white",
      title: "text-blush-crimson",
      desc: "text-espresso",
      bar: "#D32254",
      stroke: "rgba(211, 34, 84, 0.35)",
    },
  };

  const c = colors[tone];

  return (
    <div className="mb-10 sm:mb-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-3">
        <div>
          <p
            className={`font-mono text-[11px] uppercase tracking-[0.22em] mb-3 flex items-center gap-2 ${c.eyebrow}`}
          >
            <span>・</span>
            {Icon && <Icon size={12} />}
            <span>
              {index} / {eyebrow}
            </span>
          </p>
          <h2
            className={`font-caps text-6xl sm:text-7xl md:text-8xl leading-[0.88] tracking-tight uppercase ${c.title}`}
          >
            <BlockWipeReveal barColor={c.bar}>{title}</BlockWipeReveal>
          </h2>
        </div>

        {description && (
          <p className={`text-sm leading-relaxed max-w-sm ${c.desc}`}>{description}</p>
        )}
      </div>

      {/* HSMKRT Interactive Elastic Bounce SVG Divider */}
      <ElasticDivider stroke={c.stroke} />
    </div>
  );
}
