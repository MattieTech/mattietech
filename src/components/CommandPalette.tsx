"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

const DESTINATIONS = [
  { id: "about", label: "About & Engagement", hint: "Identity, CUSTECH & current focus" },
  { id: "skills", label: "Skills & Agentic Stack", hint: "Categorized engineering tools" },
  { id: "projects", label: "Projects", hint: "Audited repositories & live apps" },
  { id: "experience", label: "Experience & Leadership", hint: "Airtel, SmartCash, NACOS & Hackathon" },
  { id: "achievements", label: "Achievements", hint: "4.85 CGPA, leadership & credentials" },
  { id: "timeline", label: "Professional Timeline", hint: "Milestones & growth" },
  { id: "opensource", label: "GitHub Activity", hint: "Repositories & contributions" },
  { id: "resume", label: "Download CV", hint: "Formatted curriculum vitae (PDF)" },
  { id: "terminal", label: "Terminal", hint: "Interactive CLI" },
  { id: "contact", label: "Contact", hint: "Email, WhatsApp & socials" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter(
      (d) => d.label.toLowerCase().includes(q) || d.hint.toLowerCase().includes(q)
    );
  }, [query]);

  function go(id: string) {
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open search"
        className="hidden sm:flex items-center gap-2 rounded-full bg-bone/90 backdrop-blur-md text-espresso border border-espresso/15 px-3.5 py-2 text-xs hover:bg-lime-acid hover:text-olive transition-colors shadow-sm"
      >
        <Search size={13} />
        <span className="font-mono">⌘K</span>
      </button>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open search"
        className="sm:hidden w-12 h-12 grid place-items-center rounded-xl bg-bone/90 text-espresso border border-espresso/15 shadow-sm hover:bg-lime-acid"
      >
        <Search size={16} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="fixed z-[91] top-16 sm:top-24 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full max-w-lg mx-auto rounded-2xl border border-olive-border bg-olive text-bone shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-void-border">
                <Search size={16} className="text-paper-muted shrink-0" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a section…"
                  className="flex-1 bg-transparent outline-none text-sm text-paper placeholder:text-paper-muted/50"
                />
                <kbd className="hidden sm:inline-block font-mono text-[10px] text-paper-muted border border-void-border rounded px-1.5 py-0.5">
                  esc
                </kbd>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close search"
                  className="p-1 rounded-md text-paper-muted hover:text-paper hover:bg-void-border transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto py-2">
                {results.length === 0 && (
                  <p className="px-4 py-6 text-sm text-paper-muted text-center">No matches.</p>
                )}
                {results.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => go(d.id)}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-signal/15 hover:pl-5 transition-all cursor-pointer group"
                  >
                    <span className="text-sm text-paper font-medium group-hover:text-signal transition-colors">
                      {d.label}
                    </span>
                    <span className="text-xs text-paper-muted font-mono">{d.hint}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
