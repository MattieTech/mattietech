"use client";

import { useEffect, useRef } from "react";

/**
 * 60fps interactive HTML5 Canvas combining:
 * 1) Flowing topographical contour wave lines (landonorris.com)
 * 2) Pointer-reactive organic liquid field & orbiting rings (hsmkrt1996.com)
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: 0.65, y: 0.42, tx: 0.65, ty: 0.42, vx: 0, vy: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointer.vx = (nx - pointer.tx) * 25;
      pointer.vy = (ny - pointer.ty) * 25;
      pointer.tx = Math.max(0, Math.min(1, nx));
      pointer.ty = Math.max(0, Math.min(1, ny));
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let t = 0;
    const render = () => {
      t += reduced ? 0 : 0.012;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.vx *= 0.92;
      pointer.vy *= 0.92;

      ctx.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;

      // 1. Organic liquid radial aura that morphs smoothly with time + pointer
      const r1 = Math.max(width, height) * 0.42;
      const bx1 = width * 0.72 + Math.sin(t * 0.8) * 60 + (px - width * 0.5) * 0.14;
      const by1 = height * 0.28 + Math.cos(t * 0.65) * 45 + (py - height * 0.5) * 0.14;
      const grad1 = ctx.createRadialGradient(bx1, by1, 10, bx1, by1, r1);
      grad1.addColorStop(0, "rgba(210, 255, 0, 0.22)");
      grad1.addColorStop(0.45, "rgba(210, 255, 0, 0.07)");
      grad1.addColorStop(1, "rgba(210, 255, 0, 0)");
      ctx.fillStyle = grad1;
      ctx.beginPath();
      ctx.arc(bx1, by1, r1, 0, Math.PI * 2);
      ctx.fill();

      // Secondary warm blush-crimson energy pocket on lower-left
      const r2 = Math.max(width, height) * 0.36;
      const bx2 = width * 0.22 + Math.cos(t * 0.7) * 55 - (px - width * 0.5) * 0.08;
      const by2 = height * 0.76 + Math.sin(t * 0.9) * 40 - (py - height * 0.5) * 0.08;
      const grad2 = ctx.createRadialGradient(bx2, by2, 10, bx2, by2, r2);
      grad2.addColorStop(0, "rgba(255, 171, 183, 0.13)");
      grad2.addColorStop(0.5, "rgba(211, 34, 84, 0.05)");
      grad2.addColorStop(1, "rgba(211, 34, 84, 0)");
      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.arc(bx2, by2, r2, 0, Math.PI * 2);
      ctx.fill();

      // 2. Flowing animated topographical contour ribbons reacting to cursor
      const lineCount = 11;
      for (let i = 0; i < lineCount; i++) {
        const yBase = (height / (lineCount + 1)) * (i + 1);
        ctx.beginPath();
        const isAccent = i === 3 || i === 7;
        ctx.strokeStyle = isAccent
          ? "rgba(210, 255, 0, 0.14)"
          : "rgba(240, 239, 235, 0.065)";
        ctx.lineWidth = isAccent ? 1.2 : 0.85;

        const step = 32;
        for (let x = -step; x <= width + step; x += step) {
          const distX = x - px;
          const distY = yBase - py;
          const dist = Math.sqrt(distX * distX + distY * distY);
          const pull = Math.max(0, 1 - dist / 340);
          const wave =
            Math.sin(x * 0.0042 + t * 1.15 + i * 0.55) * 26 +
            Math.cos(x * 0.0021 - t * 0.7 + i) * 18;
          const cursorWarp = pull * pull * (distY > 0 ? 44 : -44);
          const y = yBase + wave + cursorWarp;

          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Organic morphing wireframe ring orbiting pointer (Lando helmet-wireframe feel)
      ctx.save();
      ctx.translate(bx1, by1);
      ctx.beginPath();
      const ringPts = 72;
      const baseR = Math.min(width, height) * 0.24;
      for (let j = 0; j <= ringPts; j++) {
        const a = (j / ringPts) * Math.PI * 2;
        const wobble =
          Math.sin(a * 3 + t * 1.6) * 16 +
          Math.cos(a * 5 - t * 1.2) * 9;
        const rad = baseR + wobble;
        const rx = Math.cos(a) * rad;
        const ry = Math.sin(a) * rad;
        if (j === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(210, 255, 0, 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
