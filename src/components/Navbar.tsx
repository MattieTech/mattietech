"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useActiveSection } from "@/lib/useActiveSection";
import { projects, profile } from "@/lib/data";
import { LandoButton } from "./MotionPrimitives";
import CommandPalette from "./CommandPalette";

const DRAWER_LINKS = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "WORKS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "achievements", label: "AWARDS" },
  { id: "timeline", label: "TIMELINE" },
  { id: "opensource", label: "GITHUB" },
  { id: "resume", label: "CV / RESUME" },
  { id: "contact", label: "SAY HI" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hamHovered, setHamHovered] = useState(false);
  const active = useActiveSection(DRAWER_LINKS.map((s) => s.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  function jumpTo(id: string) {
    setDrawerOpen(false);
    setTimeout(() => {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-4 sm:px-6 md:px-10 py-4 flex items-center justify-between">
        {/* Top-Left Condensing Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            jumpTo("home");
          }}
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-[7px] bg-bone/95 backdrop-blur-md text-olive border border-olive/15 px-4 py-2 shadow-sm hover:bg-lime-acid transition-colors duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-blush-crimson" aria-hidden="true" />
          <span className="font-caps text-2xl sm:text-3xl leading-none tracking-wide pt-0.5">
            {scrolled ? "MATTIETECH" : "MATTHEW ALIU"}
          </span>
        </a>

        {/* Top-Right Controls: Search + Lando CTA + Mobile-Only Square Hamburger */}
        <div className="pointer-events-auto flex items-center gap-2.5 lg:mr-16">
          <CommandPalette />

          <div className="hidden sm:block">
            <LandoButton
              label="SAY HI"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                jumpTo("contact");
              }}
              variant="lime"
              className="py-2.5 px-4"
            />
          </div>

          {/* Mobile-Only Small Square Lando Hamburger Button */}
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            onMouseEnter={() => setHamHovered(true)}
            onMouseLeave={() => setHamHovered(false)}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            className={`lg:hidden relative w-12 h-12 rounded-[7px] border transition-colors duration-500 ease-[cubic-bezier(0.65,0.05,0,1)] grid place-items-center shadow-md ${
              drawerOpen || hamHovered
                ? "bg-lime-acid border-olive text-olive"
                : "bg-white border-olive/15 text-olive"
            }`}
          >
            <span className="relative w-5 h-3.5 block" aria-hidden="true">
              <motion.span
                animate={
                  drawerOpen
                    ? { width: "100%", x: 0, y: 6, rotate: 45 }
                    : hamHovered
                      ? { width: "55%", x: 9, y: 2, rotate: 0 }
                      : { width: "100%", x: 0, y: 2, rotate: 0 }
                }
                transition={{ duration: 0.42, ease: [0.65, 0.05, 0, 1] }}
                className="absolute left-0 top-0 h-[2px] bg-olive rounded-full origin-center"
              />
              <motion.span
                animate={
                  drawerOpen
                    ? { width: "100%", x: 0, y: 6, rotate: -45 }
                    : hamHovered
                      ? { width: "100%", x: 0, y: 10, rotate: 0 }
                      : { width: "55%", x: 0, y: 10, rotate: 0 }
                }
                transition={{ duration: 0.42, ease: [0.65, 0.05, 0, 1] }}
                className="absolute left-0 top-0 h-[2px] bg-olive rounded-full origin-center"
              />
            </span>
          </button>
        </div>
      </header>

      {/* Desktop-Only Original Long Right-Edge Vertical White Pill Trigger */}
      <button
        type="button"
        onClick={() => setDrawerOpen((v) => !v)}
        onMouseEnter={() => setHamHovered(true)}
        onMouseLeave={() => setHamHovered(false)}
        aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={drawerOpen}
        data-cursor="MENU"
        className={`hidden lg:flex fixed right-3 top-3 bottom-3 z-50 w-12 rounded-[10px] shadow-xl border items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.65,0.05,0,1)] ${
          drawerOpen || hamHovered
            ? "bg-lime-acid border-olive/30 text-olive scale-x-[0.92]"
            : "bg-white border-espresso/10 text-espresso"
        }`}
      >
        <span className="relative w-5 h-3.5 block" aria-hidden="true">
          <motion.span
            animate={
              drawerOpen
                ? { width: "100%", x: 0, y: 6, rotate: 45 }
                : hamHovered
                  ? { width: "55%", x: 9, y: 1, rotate: 0 }
                  : { width: "100%", x: 0, y: 1, rotate: 0 }
            }
            transition={{ duration: 0.4, ease: [0.65, 0.05, 0, 1] }}
            className="absolute left-0 top-0 h-[3px] bg-espresso rounded-full origin-center"
          />
          <motion.span
            animate={
              drawerOpen
                ? { width: "100%", x: 0, y: 6, rotate: -45 }
                : hamHovered
                  ? { width: "100%", x: 0, y: 10, rotate: 0 }
                  : { width: "55%", x: 0, y: 10, rotate: 0 }
            }
            transition={{ duration: 0.4, ease: [0.65, 0.05, 0, 1] }}
            className="absolute left-0 top-0 h-[3px] bg-espresso rounded-full origin-center"
          />
        </span>
      </button>

      {/* Two-Layer Warm-Grey Tactile Slide Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-sm cursor-pointer"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed top-2 right-2 bottom-2 z-[95] w-[calc(100vw-16px)] sm:w-[500px] rounded-2xl bg-bone-muted p-2.5 sm:p-3 shadow-2xl flex flex-col"
            >
              <div className="flex-1 rounded-xl bg-bone-drawer text-espresso overflow-y-auto p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-5 border-b border-espresso/20">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                      ・ MENU // MATTIETECH
                    </span>
                    <button
                      onClick={() => setDrawerOpen(false)}
                      aria-label="Close navigation menu"
                      className="w-11 h-11 rounded-[7px] bg-lime-acid text-olive border border-olive/20 grid place-items-center shadow-md hover:bg-white transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <nav className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1">
                    {DRAWER_LINKS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => jumpTo(item.id)}
                        className={`text-left font-caps text-5xl sm:text-6xl leading-[0.92] tracking-tight transition-colors py-1 ${
                          active === item.id
                            ? "text-blush-crimson"
                            : "text-espresso hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </nav>

                  <div className="mt-8 pt-6 border-t border-espresso/20">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-4">
                      ・ SELECTED WORKS ({projects.length})
                    </p>
                    <div className="space-y-3">
                      {projects.slice(0, 5).map((proj) => (
                        <button
                          key={proj.id}
                          onClick={() => jumpTo("projects")}
                          className="w-full flex items-center gap-4 p-2 rounded-xl bg-bone/75 hover:bg-white transition-colors text-left group"
                        >
                          <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-olive shrink-0">
                            {proj.preview ? (
                              <Image
                                src={proj.preview}
                                alt={proj.name}
                                fill
                                className="object-cover object-top"
                              />
                            ) : (
                              <div className="w-full h-full grid place-items-center font-caps text-xl text-lime-acid">
                                {proj.acronym}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-caps text-3xl leading-none text-espresso group-hover:text-blush-crimson transition-colors truncate">
                              {proj.name}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-espresso-muted mt-1">
                              {proj.category} · {proj.status}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-espresso/20 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    GITHUB ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    LINKEDIN ↗
                  </a>
                  <a
                    href={profile.resumeHref}
                    download="Matthew-Aliu-Resume.pdf"
                    className="rounded-[7px] bg-olive text-lime-acid px-3.5 py-1.5 font-bold hover:bg-blush-crimson hover:text-white transition-colors"
                  >
                    DOWNLOAD CV ↓
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
