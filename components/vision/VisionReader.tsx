"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

/** Progressive enhancement only: the paper reads fully without this script. */
export function VisionReader({ locale }: { locale: Locale }) {
  const bar = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<{ src: string; label: string; alt: string } | null>(null);
  const [large, setLarge] = useState(false);
  const zh = locale === "zh";

  useEffect(() => {
    const body = document.getElementById("vision-paper");
    if (!body) return;
    const links = new Map([...document.querySelectorAll<HTMLAnchorElement>("[data-vision-nav] a")].map((link) => [link.hash.slice(1), link]));
    const chapters = [...body.querySelectorAll<HTMLElement>("[data-vision-chapter]")];
    let frame = 0;
    let active = "";
    const update = () => {
      frame = 0;
      const box = body.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      let next = "";
      for (const chapter of chapters) { if (chapter.getBoundingClientRect().top < window.innerHeight * 0.35) next = chapter.id; else break; }
      if (next === active) return;
      links.get(active)?.removeAttribute("aria-current");
      const link = links.get(next);
      link?.setAttribute("aria-current", "location");
      const list = link?.closest<HTMLElement>("[data-vision-nav]");
      if (link && list) {
        const delta = link.getBoundingClientRect().top - list.getBoundingClientRect().top;
        if (delta < 0 || delta > list.clientHeight - 40) list.scrollTop += delta - list.clientHeight / 2;
      }
      active = next;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const open = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-vision-zoom]");
      if (!link) return;
      event.preventDefault();
      setLarge(false);
      setZoom({ src: link.getAttribute("href") ?? "", label: link.dataset.visionZoom ?? "", alt: link.closest("figure")?.querySelector("img")?.alt ?? "" });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    body.addEventListener("click", open);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      body.removeEventListener("click", open);
    };
  }, []);

  useEffect(() => { if (zoom && !dialog.current?.open) dialog.current?.showModal(); }, [zoom]);

  return <>
    <div className="vp-progress" aria-hidden="true"><div ref={bar} /></div>
    <dialog ref={dialog} className="vp-dialog" aria-label={zoom?.label} onClose={() => setZoom(null)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="vp-dialog-bar"><strong>{zoom?.label}</strong>
        <button type="button" onClick={() => setLarge((value) => !value)} aria-pressed={large}>{large ? (zh ? "适应窗口" : "Fit to window") : (zh ? "更大" : "Larger")}</button>
        <button type="button" onClick={() => dialog.current?.close()}>{zh ? "关闭" : "Close"}</button>
      </div>
      <div className={large ? "vp-dialog-view vp-dialog-large" : "vp-dialog-view"}>{zoom && <img src={zoom.src} alt={zoom.alt} />}</div>
    </dialog>
  </>;
}
