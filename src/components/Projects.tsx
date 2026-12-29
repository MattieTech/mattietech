"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  FolderGit2,
  ArrowUpRight,
  X,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { CircularWipeBand, ElasticDivider, VelocityMarquee, MotionCard } from "./MotionPrimitives";
import { projects, type Project, type ProjectCategory } from "@/lib/data";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Civic & Campus",
  "Web & Tools",
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveProject(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? "hidden" : "";
  }, [activeProject]);

  return (
    <CircularWipeBand
      id="projects"
      bgClass="bg-bone"
      className="py-20 md:py-28 scroll-mt-16 bg-olive text-espresso"
    >
      {/* Dual Opposing Scroll-Velocity Kinetic Marquees */}
      <div className="mb-14 overflow-hidden select-none" aria-hidden="true">
        <ElasticDivider stroke="rgba(48,44,26,0.22)" className="-mb-3" />
        <VelocityMarquee
          text="SELECTED PROJECTS ·"
          baseVelocity={-0.65}
          className="font-caps text-7xl sm:text-8xl md:text-9xl leading-[0.84] text-espresso/90 py-1"
        />
        <VelocityMarquee
          text="GITHUB.COM/MATTIETECH · LIVE BUILDS ·"
          baseVelocity={0.5}
          className="font-caps text-5xl sm:text-6xl leading-[0.86] text-espresso/30 py-1"
        />
        <ElasticDivider stroke="rgba(48,44,26,0.22)" className="-mt-3" />
      </div>

      <div className="container-content">
        <SectionHeading
          icon={FolderGit2}
          index="03"
          eyebrow="AUDITED WORKS"
          title="SELECTED PROJECTS."
          description="Audited repositories and verified live builds. Click any card for architecture details."
          tone="bone"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                data-cursor="FILTER"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-espresso text-lime-acid font-semibold"
                    : "border border-espresso/20 text-espresso-muted hover:border-espresso hover:text-espresso bg-white/70"
                }`}
              >
                <span>{cat}</span>
                <span className="text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Tactile Spring-Animated Project Deck */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.id}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="min-w-0 w-full"
              >
                <MotionCard
                  delay={(i % 2) * 0.06}
                  spotlightColor="rgba(210, 255, 0, 0.22)"
                  tilt={4.5}
                  cursorLabel="ACTION"
                  className="h-full w-full min-w-0 rounded-[14px] bg-white text-espresso card-tactile overflow-hidden flex flex-col"
                >
                {project.preview ? (
                  <div
                    onClick={() => setActiveProject(project)}
                    className="relative bg-olive border-b border-espresso/10 cursor-pointer group"
                  >
                    <div className="flex items-center gap-1.5 px-3.5 py-2 bg-olive-raised">
                      <span className="w-2 h-2 rounded-full bg-blush" />
                      <span className="w-2 h-2 rounded-full bg-marigold" />
                      <span className="w-2 h-2 rounded-full bg-lime-acid" />
                      <span className="ml-2 flex-1 font-mono text-[10px] text-paper-muted truncate">
                        {project.demo || project.github}
                      </span>
                    </div>
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={project.preview}
                        alt={`${project.name} live homepage screenshot`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => setActiveProject(project)}
                    className="relative aspect-[16/7] p-6 bg-olive text-bone bg-topo-dark flex flex-col justify-between cursor-pointer"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-lime-acid flex items-center gap-1.5">
                        <Layers size={12} />
                        {project.category} // SPEC
                      </span>
                      <span className="text-paper-muted">{project.status}</span>
                    </div>
                    <div>
                      <p className="font-caps text-5xl sm:text-6xl leading-[0.88] text-bone">
                        {project.name}
                      </p>
                      <p className="font-mono text-[10px] text-paper-muted mt-1.5 truncate">
                        {project.repoNote || "Architecture & planned modules"}
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-5 sm:p-6 flex flex-col flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso-muted block truncate">
                        ・ {project.category} · {project.year}
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-espresso mt-0.5 break-words">
                        {project.name}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full font-semibold ${
                        project.status === "Live" || project.status === "Shipped"
                          ? "bg-lime-acid text-olive"
                          : "bg-bone text-espresso border border-espresso/15"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-espresso-muted leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-bone text-espresso border border-espresso/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="font-mono text-[10px] px-2 py-1 text-espresso-muted">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-5 flex items-end justify-between gap-3 border-t border-espresso/10">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="LIVE"
                          className="inline-flex items-center gap-1.5 rounded-full bg-espresso text-lime-acid font-mono text-[11px] uppercase tracking-wider font-semibold px-3.5 py-2 hover:bg-blush-crimson hover:text-white transition-colors"
                        >
                          <ExternalLink size={12} />
                          Live
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="CODE"
                          className="inline-flex items-center gap-1.5 rounded-full border border-espresso/25 text-espresso font-mono text-[11px] uppercase tracking-wider px-3.5 py-2 hover:bg-espresso hover:text-bone transition-colors"
                        >
                          <Github size={12} />
                          GitHub
                        </a>
                      )}
                      <button
                        onClick={() => setActiveProject(project)}
                        data-cursor="SPEC"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-blush-crimson font-semibold hover:underline px-2 py-2"
                      >
                        Details
                        <ArrowUpRight size={13} />
                      </button>
                    </div>

                    <span
                      aria-hidden="true"
                      className="hidden sm:block font-caps text-6xl leading-[0.72] text-espresso/12 select-none -mb-2"
                    >
                      {project.acronym}
                    </span>
                  </div>
                </div>
                </MotionCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Split-Pane Project Spec Modal */}
      <AnimatePresence>
        {activeProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.name}
              className="fixed z-[95] inset-4 sm:inset-8 lg:inset-12 max-w-5xl mx-auto my-auto max-h-[90vh] overflow-y-auto rounded-[16px] bg-bone text-espresso shadow-2xl border border-espresso/15"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-espresso/15 bg-bone/95 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-blush-crimson font-semibold">
                    ・ SPEC
                  </span>
                  <h3 className="font-caps text-4xl leading-none text-espresso pt-1">
                    {activeProject.name}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full bg-white text-espresso grid place-items-center shadow hover:bg-lime-acid transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid lg:grid-cols-[1.45fr_0.95fr] gap-8 p-6 sm:p-8">
                <div className="space-y-6">
                  {activeProject.preview && (
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-espresso/15 bg-olive">
                      <Image
                        src={activeProject.preview}
                        alt={`${activeProject.name} screenshot`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-blush-crimson font-semibold mb-2">
                      ・ ARCHITECTURE
                    </h4>
                    <p className="text-sm sm:text-base text-espresso-muted leading-relaxed">
                      {activeProject.caseStudy}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-blush-crimson font-semibold mb-3">
                      ・ CAPABILITIES
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 size={15} className="text-espresso shrink-0 mt-0.5" />
                          <span className="text-espresso-muted">{f}</span>
                        </li>
                      ))}
                      {activeProject.plannedFeatures?.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <Clock size={15} className="text-blush-crimson shrink-0 mt-0.5" />
                          <span className="text-espresso-muted">
                            <span className="font-mono text-xs text-blush-crimson font-semibold">
                              Planned:{" "}
                            </span>
                            {f}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6 lg:border-l lg:border-espresso/15 lg:pl-8">
                  <div className="space-y-3.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-espresso-muted">
                        STATUS
                      </p>
                      <p className="font-mono text-sm font-semibold mt-0.5">
                        {activeProject.status}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-espresso-muted">
                        CATEGORY
                      </p>
                      <p className="font-mono text-sm font-semibold mt-0.5">
                        {activeProject.category}
                      </p>
                    </div>
                    {activeProject.repoNote && (
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-espresso-muted">
                          NOTE
                        </p>
                        <p className="text-xs text-espresso-muted mt-0.5">
                          {activeProject.repoNote}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 border-t border-espresso/15">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-espresso-muted mb-2.5">
                      STACK
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white border border-espresso/15 text-espresso"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-espresso/15 flex flex-col gap-3">
                    {activeProject.demo && (
                      <a
                        href={activeProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-espresso w-full"
                      >
                        <ExternalLink size={14} />
                        Open Live Site
                      </a>
                    )}
                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-dark w-full"
                      >
                        <Github size={14} />
                        View GitHub Repo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </CircularWipeBand>
  );
}
