"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  accent: boolean;
};

/**
 * 60fps Video-Grade Cinema Hero Canvas (ALWAYS ALIVE even when not scrolling):
 * 1) Continuously flying 3D perspective telemetry terrain grid
 * 2) Morphing volumetric acid-lime & blush-crimson energy fields
 * 3) Live 3D depth particle network with dynamic vector connections
 * 4) Counter-rotating harmonic gyroscopic wireframe rings + sweeping scan beam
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

    const pointer = { x: 0.65, y: 0.42, tx: 0.65, ty: 0.42 };
    let particles: Particle[] = [];

    const initParticles = (w: number, h: number) => {
      const count = w < 640 ? 28 : 54;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.4 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.55,
        vy: -0.18 - Math.random() * 0.42,
        size: 1.2 + Math.random() * 2.2,
        accent: i % 3 !== 0,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(width, height);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let t = 0;
    const render = () => {
      t += reduced ? 0 : 0.016;
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      ctx.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const cx = width * 0.5 + (pointer.x - 0.5) * 90;
      const horizonY = height * 0.56 + (pointer.y - 0.5) * 36;

      // 1. Living Volumetric Energy Pockets (always orbiting & breathing)
      const r1 = Math.max(width, height) * 0.48;
      const bx1 = width * 0.76 + Math.sin(t * 0.75) * 95 + (px - width * 0.5) * 0.14;
      const by1 = height * 0.28 + Math.cos(t * 0.62) * 65 + (py - height * 0.5) * 0.12;
      const g1 = ctx.createRadialGradient(bx1, by1, 8, bx1, by1, r1);
      g1.addColorStop(0, "rgba(210, 255, 0, 0.28)");
      g1.addColorStop(0.4, "rgba(210, 255, 0, 0.09)");
      g1.addColorStop(1, "rgba(210, 255, 0, 0)");
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(bx1, by1, r1, 0, Math.PI * 2);
      ctx.fill();

      const r2 = Math.max(width, height) * 0.42;
      const bx2 = width * 0.18 + Math.cos(t * 0.68) * 80 - (px - width * 0.5) * 0.09;
      const by2 = height * 0.78 + Math.sin(t * 0.85) * 55;
      const g2 = ctx.createRadialGradient(bx2, by2, 8, bx2, by2, r2);
      g2.addColorStop(0, "rgba(255, 171, 183, 0.18)");
      g2.addColorStop(0.48, "rgba(211, 34, 84, 0.07)");
      g2.addColorStop(1, "rgba(211, 34, 84, 0)");
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(bx2, by2, r2, 0, Math.PI * 2);
      ctx.fill();

      // 2. Continuously Flying 3D Perspective Telemetry Floor Grid
      ctx.save();
      const gridLinesH = 12;
      const speedOffset = (t * 0.45) % 1;
      for (let i = 0; i < gridLinesH; i++) {
        const depth = (i + speedOffset) / gridLinesH;
        const eased = depth * depth;
        const y = horizonY + eased * (height - horizonY + 80);
        const alpha = Math.min(0.24, eased * 0.28);
        ctx.strokeStyle = i % 3 === 0 ? `rgba(210, 255, 0, ${alpha})` : `rgba(240, 239, 235, ${alpha * 0.45})`;
        ctx.lineWidth = 0.8 + eased * 0.9;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const gridLinesV = 14;
      for (let j = -gridLinesV / 2; j <= gridLinesV / 2; j++) {
        const spread = j / (gridLinesV / 2);
        const topX = cx + spread * width * 0.14;
        const botX = cx + spread * width * 1.15;
        ctx.strokeStyle = Math.abs(j) % 3 === 0 ? "rgba(210, 255, 0, 0.11)" : "rgba(240, 239, 235, 0.055)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, height + 20);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Flowing Topographic Wave Ribbons (reacting continuously to time + cursor)
      const waveCount = 8;
      for (let i = 0; i < waveCount; i++) {
        const yBase = (height * 0.12) + (i / waveCount) * (height * 0.72);
        ctx.beginPath();
        const isLime = i === 2 || i === 5;
        ctx.strokeStyle = isLime ? "rgba(210, 255, 0, 0.22)" : "rgba(240, 239, 235, 0.08)";
        ctx.lineWidth = isLime ? 1.35 : 0.85;
        for (let x = -24; x <= width + 24; x += 28) {
          const dx = x - px;
          const dy = yBase - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pull = Math.max(0, 1 - dist / 320);
          const y =
            yBase +
            Math.sin(x * 0.0045 + t * 1.5 + i * 0.7) * 28 +
            Math.cos(x * 0.0022 - t * 0.95 + i) * 16 +
            pull * pull * (dy > 0 ? 48 : -48);
          if (x === -24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 4. Dual Counter-Rotating Morphing Gyroscopic Rings (aerospace/motorsport HUD)
      ctx.save();
      ctx.translate(bx1, by1);
      const baseR = Math.min(width, height) * 0.23;
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath();
        const pts = 72;
        const dir = ring === 0 ? 1 : -1;
        const rScale = ring === 0 ? 1 : 0.72;
        for (let j = 0; j <= pts; j++) {
          const a = (j / pts) * Math.PI * 2;
          const wobble =
            Math.sin(a * 3 + t * 1.9 * dir) * 16 +
            Math.cos(a * 5 - t * 1.4 * dir) * 8;
          const rad = baseR * rScale + wobble;
          const rx = Math.cos(a) * rad;
          const ry = Math.sin(a) * rad;
          if (j === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.strokeStyle = ring === 0 ? "rgba(210, 255, 0, 0.32)" : "rgba(255, 171, 183, 0.22)";
        ctx.lineWidth = ring === 0 ? 1.3 : 1;
        if (ring === 1) ctx.setLineDash([6, 8]);
        else ctx.setLineDash([]);
        ctx.stroke();
      }
      ctx.restore();

      // 5. Sweeping Cinematic Telemetry Scan Beam
      const scanY = ((t * 95) % (height + 180)) - 90;
      const scanGrad = ctx.createLinearGradient(0, scanY - 45, 0, scanY + 45);
      scanGrad.addColorStop(0, "rgba(210, 255, 0, 0)");
      scanGrad.addColorStop(0.5, "rgba(210, 255, 0, 0.08)");
      scanGrad.addColorStop(1, "rgba(210, 255, 0, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 45, width, 90);

      // 6. Live 3D Particle Network + Vector Synapses
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        ctx.fillStyle = p.accent ? "rgba(210, 255, 0, 0.72)" : "rgba(240, 239, 235, 0.45)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.z, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles into live neural mesh
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14500) {
            const alpha = (1 - d2 / 14500) * 0.18;
            ctx.strokeStyle = `rgba(210, 255, 0, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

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
