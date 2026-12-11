"use client";

import { useEffect, useRef } from "react";

/**
 * Purely decorative projected 3D energy sculpture: no integration topology.
 * The scene is rendered only while visible. Reduced-motion and no-canvas
 * contexts preserve the CSS optical sculpture and accessible HTML controls.
 */
export function LivingEnergyField({ activeIndex, activeAngle }: { activeIndex: number | null; activeAngle: number | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(activeIndex);
  const angleRef = useRef(activeAngle);
  useEffect(() => { activeRef.current = activeIndex; angleRef.current = activeAngle; }, [activeIndex, activeAngle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 1020px)");
    let width = 1, height = 1, visible = true, reduced = motion.matches;
    let raf = 0, previous = 0, elapsed = 0;
    const pi2 = Math.PI * 2;
    const count = 92;
    const particles = Array.from({ length: count }, (_, i) => ({
      phase: i * 2.399963229728653,
      latitude: Math.acos(1 - 2 * (i + .5) / count),
      radius: .82 + (i % 7) * .054,
      size: .55 + (i % 5) * .36
    }));
    // Directions are calculated from actual HTML label coordinates, not a hard-coded eight-node list.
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
      base.addColorStop(0, "rgba(105,88,174,.34)");
      base.addColorStop(.42, "rgba(133,117,199,.22)");
      base.addColorStop(1, "rgba(176,166,219,0)");
      ctx.fillStyle = base;
      ctx.beginPath(); ctx.ellipse(centerX, centerY, scale * 2.25, scale * 1.8, 0, 0, pi2); ctx.fill();
      // Five visible, unclosed currents replace monotonous faint filaments.
      for (let i = 0; i < 5; i++) {
        const offset = i * 1.16 + time * (i % 2 ? -.055 : .065);
        const start = project(.65 + i * .17, offset, scale * 1.12, time);
        const mid = project(1.28 + i * .11, offset + .9, scale * 1.48, time);
        const end = project(1.86 + i * .12, offset + 1.8, scale * 1.92, time);
        const glow = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
        glow.addColorStop(0, "rgba(109,87,205,0)");
        glow.addColorStop(.44, i % 2 ? "rgba(100,123,218,.67)" : "rgba(122,84,205,.68)");
        glow.addColorStop(1, "rgba(151,126,212,0)");
        ctx.save();
        ctx.strokeStyle = glow;
        ctx.lineCap = "round";
        ctx.shadowColor = i % 2 ? "rgba(89,130,226,.48)" : "rgba(137,91,205,.48)";
        ctx.shadowBlur = 17;
        ctx.lineWidth = i === 1 ? 3.2 : 2.15;
        ctx.beginPath(); ctx.moveTo(start.x, start.y);
        ctx.quadraticCurveTo(mid.x, mid.y, end.x, end.y); ctx.stroke();
        ctx.restore();
      }
      // Curved filaments do not form fixed planetary tracks.
      for (let i = 0; i < 26; i++) {
        const phase = i * 2.399963229728653;
        const latitude = .33 + ((i * 7) % 20) * .12;
        const a = project(latitude, phase, scale * .9, time);
        const b = project(latitude + .48, phase + .55, scale * 1.22, time);
        const c = project(latitude + .92, phase + 1.26, scale * 1.5, time);
        const opacity = .17 + .17 * (Math.sin(time * .32 + i * .61) + 1) / 2;
        ctx.strokeStyle = `rgba(117,110,170,${opacity})`;
        ctx.lineWidth = i % 6 === 0 ? 1.65 : .82;
        ctx.beginPath(); ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(b.x, b.y, c.x, c.y);
        ctx.stroke();
      }
      for (const p of particles) {
        const at = project(p.latitude, p.phase, scale * p.radius * 1.5, time);
        const alpha = (.32 + (at.z + 1) * .19) * (.78 + .22 * Math.sin(time * .6 + p.phase));
        ctx.fillStyle = `rgba(130,117,185,${Math.max(.07,alpha)})`;
        ctx.beginPath(); ctx.arc(at.x, at.y, p.size * 1.25 * (1 + (at.z + 1) * .15), 0, pi2); ctx.fill();
      }
      // Sparse glints concentrate light near the core without adding clutter.
      for (let i = 0; i < 12; i++) {
        const angle = i * 2.3999632297 + time * .12;
        const distance = scale * (.94 + (i % 4) * .19);
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance * .78;
        ctx.fillStyle = "rgba(111,86,197," + (.22 + .2 * Math.abs(Math.sin(time + i))) + ")";
        ctx.beginPath(); ctx.arc(x, y, i % 4 === 0 ? 2.7 : 1.65, 0, pi2); ctx.fill();
      }
      const index = activeRef.current;
      if (index !== null && index >= 0 && angleRef.current !== null) {
        // A temporary editorial selection beam, not a real service-connection line.
        const angle = angleRef.current;
        const endX = centerX + Math.cos(angle) * scale * 2.35;
        const endY = centerY + Math.sin(angle) * scale * 1.83;
        const grad = ctx.createLinearGradient(centerX, centerY, endX, endY);
        grad.addColorStop(0, "rgba(165,133,211,.03)");
        grad.addColorStop(.55, "rgba(113,74,205,.8)");
        grad.addColorStop(1, "rgba(151,122,205,.02)");
        ctx.strokeStyle = grad; ctx.lineWidth = 3.2;
        ctx.shadowColor = "rgba(120,89,221,.55)"; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.moveTo(centerX, centerY);
        ctx.quadraticCurveTo(centerX + Math.cos(angle+.45) * scale * 1.3, centerY + Math.sin(angle+.45) * scale * 1.1, endX, endY);
        ctx.stroke();
        ctx.shadowBlur = 0;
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
