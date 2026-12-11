"use client";

import { useEffect, useRef } from "react";

/**
 * Purely decorative projected 3D energy sculpture: no integration topology.
 * The scene is rendered only while visible. Reduced-motion and no-canvas
 * contexts preserve the CSS optical sculpture and accessible HTML controls.
 */
export function LivingEnergyField({ activeIndex }: { activeIndex: number | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(activeIndex);
  useEffect(() => { activeRef.current = activeIndex; }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 700px)");
    let width = 1, height = 1, visible = true, reduced = motion.matches;
    let raf = 0, previous = 0, elapsed = 0;
    const pi2 = Math.PI * 2;
    const count = 84;
    const particles = Array.from({ length: count }, (_, i) => ({
      phase: i * 2.399963229728653,
      latitude: Math.acos(1 - 2 * (i + .5) / count),
      radius: .82 + (i % 7) * .054,
      size: .55 + (i % 5) * .36
    }));
    // 8 positions mirror selected outer labels editorially; no deployed links.
    const directions = [-2.3, -1.57, -.68, .07, .77, 1.64, 2.39, Math.PI];
    let pointerX = 0, pointerY = 0;
    function resize() {
      if (!canvas || !ctx) return;
      const box = canvas.getBoundingClientRect();
      width = Math.max(box.width, 1); height = Math.max(box.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(elapsed);
    }
    function project(lat: number, phase: number, scale: number, time: number) {
      const az = phase + time * .08;
      const x = Math.sin(lat) * Math.cos(az);
      const z = Math.sin(lat) * Math.sin(az);
      const y = Math.cos(lat);
      const pitch = pointerY * .09;
      const rx = x * Math.cos(pointerX * .12) - z * Math.sin(pointerX * .12);
      const rz = x * Math.sin(pointerX * .12) + z * Math.cos(pointerX * .12);
      const ry = y * Math.cos(pitch) - rz * Math.sin(pitch);
      const depth = rz * Math.cos(pitch) + y * Math.sin(pitch);
      const perspective = 2.8 / (2.8 - depth * .36);
      return { x: width / 2 + rx * scale * perspective, y: height / 2 + ry * scale * perspective, z: depth };
    }
    function draw(time: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      if (compact.matches) return;
      const scale = Math.min(width * .27, height * .33, 190);
      const centerX = width / 2, centerY = height / 2;
      const base = ctx.createRadialGradient(centerX, centerY, scale * .3, centerX, centerY, scale * 2.25);
      base.addColorStop(0, "rgba(151,137,195,.22)");
      base.addColorStop(.42, "rgba(175,158,211,.12)");
      base.addColorStop(1, "rgba(176,166,219,0)");
      ctx.fillStyle = base;
      ctx.beginPath(); ctx.ellipse(centerX, centerY, scale * 2.25, scale * 1.8, 0, 0, pi2); ctx.fill();
      // Curved filaments do not form fixed planetary tracks.
      for (let i = 0; i < 38; i++) {
        const phase = i * 2.399963229728653;
        const latitude = .33 + ((i * 7) % 20) * .12;
        const a = project(latitude, phase, scale * .9, time);
        const b = project(latitude + .48, phase + .55, scale * 1.22, time);
        const c = project(latitude + .92, phase + 1.26, scale * 1.5, time);
        const opacity = .08 + .1 * (Math.sin(time * .32 + i * .61) + 1) / 2;
        ctx.strokeStyle = `rgba(117,110,170,${opacity})`;
        ctx.lineWidth = i % 6 === 0 ? 1.1 : .65;
        ctx.beginPath(); ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(b.x, b.y, c.x, c.y);
        ctx.stroke();
      }
      for (const p of particles) {
        const at = project(p.latitude, p.phase, scale * p.radius * 1.5, time);
        const alpha = (.2 + (at.z + 1) * .16) * (.78 + .22 * Math.sin(time * .6 + p.phase));
        ctx.fillStyle = `rgba(130,117,185,${Math.max(.07,alpha)})`;
        ctx.beginPath(); ctx.arc(at.x, at.y, p.size * (1 + (at.z + 1) * .15), 0, pi2); ctx.fill();
      }
      const index = activeRef.current;
      if (index !== null && index >= 0 && index < directions.length) {
        // A temporary editorial selection beam, not a real service-connection line.
        const angle = directions[index];
        const endX = centerX + Math.cos(angle) * scale * 2.35;
        const endY = centerY + Math.sin(angle) * scale * 1.83;
        const grad = ctx.createLinearGradient(centerX, centerY, endX, endY);
        grad.addColorStop(0, "rgba(165,133,211,.03)");
        grad.addColorStop(.55, "rgba(138,113,197,.4)");
        grad.addColorStop(1, "rgba(151,122,205,.02)");
        ctx.strokeStyle = grad; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(centerX, centerY);
        ctx.quadraticCurveTo(centerX + Math.cos(angle+.45) * scale * 1.3, centerY + Math.sin(angle+.45) * scale * 1.1, endX, endY);
        ctx.stroke();
      }
    }
    function frame(now: number) {
      raf = 0;
      if (!visible || reduced || compact.matches) return;
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now;
      elapsed += delta;
      draw(elapsed);
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      reduced = motion.matches;
      cancelAnimationFrame(raf); raf = 0;
      previous = 0;
      draw(elapsed);
      if (!reduced && visible && !compact.matches) raf = requestAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, {rootMargin:"100px"});
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - .5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - .5) * 2));
    };
    const onLeave = () => { pointerX = 0; pointerY = 0; };
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointer);
    parent?.addEventListener("pointerleave", onLeave);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    compact.addEventListener("change", sync);
    resize();
    sync();
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect(); observer.disconnect();
      motion.removeEventListener("change", sync); compact.removeEventListener("change", sync);
      parent?.removeEventListener("pointermove", onPointer);
      parent?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="v83-energy-canvas" aria-hidden="true" />;
}
