"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navEntries, type NavEntry } from "@/data/nav";
import { localePath, type Locale } from "@/lib/i18n";

function NavigationEntry({ entry, locale }: { entry: NavEntry; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!entry.items) return <Link href={localePath(locale, entry.href ?? "/")} className="v7-nav-link">{entry.label[locale]}</Link>;
  return (
    <div className="v7-nav-group" ref={ref} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <button className="v7-nav-trigger" type="button" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        {entry.label[locale]}<ChevronDown size={13} aria-hidden="true" />
      </button>
      {open ? <div className="v7-nav-popover">
        <div className="v7-nav-popover-heading">{entry.label[locale]} <span>ONEAI LABS / INDEX</span></div>
        {entry.items.map(item => <Link key={item.href} href={localePath(locale, item.href)} className="v7-nav-popover-item" onClick={() => setOpen(false)}>
          <span><strong>{item.label[locale]}</strong>{item.hint && <small>{item.hint[locale]}</small>}</span><ArrowUpRight size={15} aria-hidden="true" />
        </Link>)}
      </div> : null}
    </div>
  );
}

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const basePath = pathname.replace(/^\/(?:en|zh)(?=\/|$)/, "") || "/";
  const isHome = basePath === "/";
  const switchTarget = locale === "zh" ? basePath : localePath("zh", basePath);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={"v7-global-header" + (isHome ? " v7-global-header-home" : "")}>
      <div className="v7-header-inner">
        <Link href={localePath(locale, "/")} className="v7-brand" aria-label="OneAI Labs home">
          <img src="/brand/oneai-official-symbol-transparent.webp" className="v7-brand-mark oneai-official-mark" width={60} height={60} alt="" /><span className="oneai-official-wordmark"><strong>ONEAI</strong><small>LABS</small></span>
        </Link>
        <nav className="v7-desktop-navigation" aria-label={locale === "zh" ? "主导航" : "Main navigation"}>
          {navEntries.map(entry => <NavigationEntry entry={entry} locale={locale} key={entry.label.en} />)}
        </nav>
        <div className="v7-header-actions">
          <Link className="v7-language" href={switchTarget} aria-label={locale === "zh" ? "Switch to English" : "切换到中文"}>{locale === "zh" ? "EN" : "中文"}</Link>
          <Link className="v7-contact-link" href={localePath(locale, "/contact")} onClick={() => setOpen(false)}>{locale === "zh" ? "联系我们" : "Get in touch"}<ArrowUpRight size={15} aria-hidden="true"/></Link>
          <button type="button" className="v7-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="v7-mobile-nav" onClick={() => setOpen(v => !v)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
      </div>
      {open && <nav id="v7-mobile-nav" className="v7-mobile-nav" aria-label={locale === "zh" ? "移动导航" : "Mobile navigation"}>
        {navEntries.map(entry => <div className="v7-mobile-group" key={entry.label.en}>
          {entry.href ? <Link href={localePath(locale, entry.href)} onClick={() => setOpen(false)}>{entry.label[locale]}<ArrowUpRight size={17}/></Link> : <p>{entry.label[locale]}</p>}
          {entry.items?.map(item => <Link className="v7-mobile-child" key={item.href} href={localePath(locale, item.href)} onClick={() => setOpen(false)}>{item.label[locale]}</Link>)}
        </div>)}
        <Link className="v7-mobile-contact" href={localePath(locale, "/contact")}>{locale === "zh" ? "开始交流" : "Start a conversation"}<ArrowUpRight size={18}/></Link>
      </nav>}
    </header>
  );
}
