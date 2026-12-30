"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useReducedMotion,
  animate,
} from "framer-motion";

/**
 * Cinematic staggered word-by-word blur-to-sharp reveal for Hero display typography.
 * Combines smooth vertical rise, subtle unblur, and crisp cubic-bezier timing.
 */
export function CinematicTextReveal({
  text,
  accentText,
  delay = 0,
  className = "",
  accentClassName = "text-lime-acid",
}: {
  text: string;
  accentText?: string;
  delay?: number;
  className?: string;
  accentClassName?: string;
}) {
  const prefersReduced = useReducedMotion();
  const baseWords = text.trim().split(/\s+/);
  const accentWords = accentText ? accentText.trim().split(/\s+/) : [];
  const allWords = [
    ...baseWords.map((w) => ({ word: w, accent: false })),
    ...accentWords.map((w) => ({ word: w, accent: true })),
  ];

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-[0.22em] ${className}`}>
      {allWords.map(({ word, accent }, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden py-[0.04em] -my-[0.04em]">
          <motion.span
            initial={
              prefersReduced
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: "88%", filter: "blur(8px)" }
            }
            animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
            transition={{
              duration: 0.72,
              delay: delay + i * 0.075,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`inline-block will-change-transform ${accent ? accentClassName : ""}`}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Lando Norris-inspired solid block-wipe text reveal.
 * A solid color bar sweeps left-to-right across the element and clears to reveal the text.
 */
export function BlockWipeReveal({
  children,
  barColor = "#D2FF00",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  barColor?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`relative inline-block overflow-hidden align-top ${className}`}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.35, delay: delay + 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, transformOrigin: "left" }}
        whileInView={{
          scaleX: [0, 1, 1, 0],
          transformOrigin: ["left", "left", "right", "right"],
        }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.72,
          delay,
          times: [0, 0.42, 0.56, 1],
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{ backgroundColor: barColor }}
        className="pointer-events-none absolute inset-0 z-10"
      />
    </span>
  );
}

/**
 * HSMKRT-inspired Elastic Bounce SVG Divider (.app-bounce-line).
 * Bends physically toward pointer movement and springs back elastically on leave.
 */
export function ElasticDivider({
  stroke = "rgba(48,44,26,0.28)",
  className = "",
}: {
  stroke?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progress = useRef(0);
  const xPos = useRef(0.5);
  const animRef = useRef<ReturnType<typeof animate> | null>(null);

  const setPath = (p: number, x: number) => {
    if (!pathRef.current) return;
    const width = 1000;
    const cx = x * width;
    const cy = 24 + p;
    pathRef.current.setAttribute("d", `M 0 24 Q ${cx} ${cy} ${width} 24`);
  };

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    animRef.current?.stop();
    const relX = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const relY = e.clientY - rect.top - rect.height / 2;
    xPos.current = relX;
    progress.current = Math.max(-22, Math.min(22, relY * 1.4));
    setPath(progress.current, xPos.current);
  };

  const onLeave = () => {
    const startVal = progress.current;
    animRef.current = animate(startVal, 0, {
      type: "spring",
      stiffness: 340,
      damping: 10,
      mass: 0.7,
      onUpdate: (v) => {
        progress.current = v;
        setPath(v, xPos.current);
      },
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative w-full h-12 flex items-center cursor-pointer select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        className="w-full h-12 overflow-visible"
      >
        <path
          ref={pathRef}
          d="M 0 24 Q 500 24 1000 24"
          fill="none"
          stroke={stroke}
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}

/**
 * HSMKRT x Lando Norris floating cursor pill.
 * Morphs into a crisp rotated Acid-Lime "ACTION" / "VIEW" / "DRAG" pill on interactive elements.
 */
export function ActionCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const trigger = target?.closest("[data-cursor]") as HTMLElement | null;
      if (trigger) {
        setLabel(trigger.getAttribute("data-cursor"));
      } else {
        setLabel(null);
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      style={{ x, y }}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[180] hidden lg:block -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          scale: label ? 1 : 0.45,
          rotate: label ? -6 : 0,
          opacity: label ? 1 : 0.65,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className={`flex items-center justify-center rounded-full shadow-xl transition-colors ${
          label
            ? "bg-lime-acid text-olive px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] border border-olive/20"
            : "w-4 h-4 bg-lime-acid/90"
        }`}
      >
        {label || ""}
      </motion.div>
    </motion.div>
  );
}

/**
 * HSMKRT-inspired scroll-driven expanding circular entrance wipe.
 * Expands a circular surface behind the section as it scrolls into the viewport.
 */
export function CircularWipeBand({
  children,
  bgClass,
  id,
  className = "",
}: {
  children: React.ReactNode;
  bgClass: string;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.72, 1.35]);
  const radius = useTransform(scrollYProgress, [0, 0.85, 1], ["48%", "12%", "0%"]);

  return (
    <section id={id} ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ scale, borderRadius: radius }}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-0 origin-top ${bgClass}`}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Scroll-velocity-reactive kinetic marquee (hsmkrt1996.com + landonorris.com).
 * Accelerates, reverses direction, and skews dynamically with scroll velocity.
 */
export function VelocityMarquee({
  text,
  baseVelocity = -0.6,
  className = "",
}: {
  text: string;
  baseVelocity?: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 55, stiffness: 260 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1800], [0, 1.4], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-2000, 0, 2000], [-3, 0, 3]);

  const directionRef = useRef<number>(baseVelocity < 0 ? -1 : 1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 40) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.25) directionRef.current = baseVelocity < 0 ? 1 : -1;
    else if (vf > 0.25) directionRef.current = baseVelocity < 0 ? -1 : 1;

    let moveBy = directionRef.current * Math.abs(baseVelocity) * dt * 3.2;
    moveBy += directionRef.current * Math.abs(vf) * dt * 3.5;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="overflow-hidden whitespace-nowrap flex select-none" aria-hidden="true">
      <motion.div style={{ x, skewX }} className={`flex whitespace-nowrap will-change-transform ${className}`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="mx-5">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Lando Norris signature staggered character-by-character vertical roll text.
 * Each character duplicates below itself inside an overflow-hidden mask and rolls up on hover.
 */
export function RollingChars({
  text,
  active,
  className = "",
}: {
  text: string;
  active: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex overflow-hidden leading-[1.15] ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <span key={i} className="relative inline-block overflow-hidden" aria-hidden="true">
          <motion.span
            animate={{ y: active ? "-100%" : "0%" }}
            transition={{
              duration: 0.34,
              delay: i * 0.016,
              ease: [0.65, 0.05, 0, 1],
            }}
            className="inline-block will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
          <motion.span
            animate={{ y: active ? "-100%" : "0%" }}
            transition={{
              duration: 0.34,
              delay: i * 0.016,
              ease: [0.65, 0.05, 0, 1],
            }}
            className="absolute left-0 top-full inline-block will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Lando Norris primary/secondary rounded-rectangle button with staggered character roll
 * and sliding arrow icon animation.
 */
export function LandoButton({
  label,
  href,
  onClick,
  target,
  variant = "lime",
  showArrow = true,
  className = "",
  cursorLabel,
}: {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  target?: string;
  variant?: "lime" | "dark" | "outlineLight" | "outlineDark";
  showArrow?: boolean;
  className?: string;
  cursorLabel?: string;
}) {
  const [hovered, setHovered] = useState(false);

  const styles: Record<typeof variant, string> = {
    lime: "bg-lime-acid text-olive border border-lime-acid",
    dark: "bg-olive text-lime-acid border border-olive",
    outlineLight: "bg-transparent text-bone border border-paper/35 hover:border-lime-acid hover:text-lime-acid",
    outlineDark: "bg-transparent text-espresso border border-espresso/30 hover:border-espresso",
  };

  const inner = (
    <>
      <RollingChars text={label} active={hovered} />
      {showArrow && (
        <span className="relative inline-flex w-3.5 h-3.5 overflow-hidden shrink-0" aria-hidden="true">
          <motion.svg
            viewBox="0 0 12 12"
            fill="none"
            animate={{ x: hovered ? 14 : 0, y: hovered ? -14 : 0 }}
            transition={{ duration: 0.32, ease: [0.65, 0.05, 0, 1] }}
            className="w-3.5 h-3.5"
          >
            <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
          <motion.svg
            viewBox="0 0 12 12"
            fill="none"
            animate={{ x: hovered ? 0 : -14, y: hovered ? 0 : 14 }}
            transition={{ duration: 0.32, ease: [0.65, 0.05, 0, 1] }}
            className="absolute inset-0 w-3.5 h-3.5"
          >
            <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </span>
      )}
    </>
  );

  const sharedClass = `inline-flex items-center justify-center gap-2.5 rounded-[7px] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] font-bold transition-colors duration-300 select-none ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-cursor={cursorLabel}
        className={sharedClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor={cursorLabel}
      className={sharedClass}
    >
      {inner}
    </button>
  );
}

/**
 * Lando Norris footer/nav text link with staggered character roll on hover.
 */
export function LandoTextLink({
  label,
  href,
  target,
  className = "",
  onClick,
}: {
  label: string;
  href: string;
  target?: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-block font-display font-bold uppercase tracking-tight transition-colors ${className}`}
    >
      <RollingChars text={label} active={hovered} />
    </a>
  );
}

/**
 * Interactive 3D perspective tilt + cursor spotlight sheen + scroll-reveal card.
 * Inspired by reactbits.dev / 21st.dev / motion.dev interactive cards.
 */
export function MotionCard({
  children,
  className = "",
  delay = 0,
  spotlightColor = "rgba(210, 255, 0, 0.14)",
  tilt = 5.5,
  cursorLabel,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  spotlightColor?: string;
  tilt?: number;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rawY, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 260, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * tilt * 2);
    rawY.set((0.5 - py) * tilt * 2);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const background = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(360px circle at ${x}% ${y}%, ${spotlightColor}, transparent 72%)`
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor={cursorLabel}
      className={`relative min-w-0 max-w-full will-change-transform ${className}`}
      whileTap={{ scale: 0.985 }}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
      />
      {children}
    </motion.div>
  );
}


