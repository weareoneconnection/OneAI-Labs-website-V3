"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Makes an overflowing row reachable by keyboard, and only while it really overflows. */
export function ScrollFocus() {
  const pathname = usePathname();
  useEffect(() => {
    const regions = [...document.querySelectorAll<HTMLElement>("main .m-carousel, main pre")];
    const update = () => regions.forEach((region) => {
      const scrolls = region.scrollWidth > region.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(region).overflowX);
      if (scrolls) region.tabIndex = 0; else region.removeAttribute("tabindex");
    });
    const observer = new ResizeObserver(update);
    regions.forEach((region) => observer.observe(region));
    update();
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
