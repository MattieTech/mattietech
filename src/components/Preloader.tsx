"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    let frame = 0;
    const totalFrames = 24;
    const timer = setInterval(() => {
      frame += 1;
      const next = Math.min(100, Math.round((frame / totalFrames) * 100));
      setPct(next);
      if (frame >= totalFrames) {
        clearInterval(timer);
        setTimeout(() => setVisible(false), 180);
      }
    }, 26);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] bg-lime-acid text-olive flex flex-col justify-between p-6 sm:p-10 select-none"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
            <span>・ MATTHEW ALIU</span>
            <span>OSARA // NIGERIA</span>
          </div>

          <div className="text-center">
            <p className="font-caps text-[34vw] sm:text-[22vw] leading-[0.82] tracking-tight">
              {String(pct).padStart(3, "0")}%
            </p>
          </div>

          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
            <span>LOAD MATTIETECH</span>
            <span>FOLIO 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
