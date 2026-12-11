"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

const scenes = [
  { id: "arrival", en: "Arrival", zh: "序章" },
  { id: "intelligence", en: "Intelligence", zh: "智能" },
  { id: "ecosystem", en: "Ecosystem", zh: "生态" },
  { id: "experience", en: "Experience", zh: "体验" },
  { id: "research", en: "Research", zh: "研究" },
  { id: "future", en: "Future", zh: "未来" }
] as const;

/** A contextual chapter index, never a scroll hijacker. Anchor navigation works without JS. */
export function SceneNavigator({ locale }: { locale: Locale }) {
  const [current, setCurrent] = useState("arrival");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = scenes.map(scene => document.getElementById(scene.id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      }
    }, { rootMargin: "-25% 0px -55% 0px", threshold: 0 });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <nav className="v72-scene-index" aria-label={locale === "zh" ? "首页章节导航" : "Homepage chapters"}>
    <span className="v72-scene-index-heading">ONEAI / INDEX</span>
    {scenes.map((scene, index) => <a
      key={scene.id}
      href={`#${scene.id}`}
      aria-current={current === scene.id ? "location" : undefined}
      className={current === scene.id ? "is-current" : undefined}
    ><span>{String(index + 1).padStart(2, "0")}</span><small>{scene[locale]}</small></a>)}
  </nav>;
}
