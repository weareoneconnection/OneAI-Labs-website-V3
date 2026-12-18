import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { connectionStatus, maturity, type ConnectionStatus, type Maturity } from "@/data/strategy/registry";

/** Maturity is always written out; the shape of the dot repeats it without relying on colour. */
export function MaturityMark({ value, locale }: { value: Maturity; locale: Locale }) {
  return <span className="x-mark" data-maturity={value}><i aria-hidden="true" />{maturity[value].label[locale]}</span>;
}

export function ConnectionMark({ value, locale }: { value: ConnectionStatus; locale: Locale }) {
  return <span className="x-line" data-connection={value}><i aria-hidden="true" />{connectionStatus[value].label[locale]}</span>;
}

/** Breadcrumb data for search engines. The visible trail is the site navigation. */
export function BreadcrumbData({ locale, trail }: { locale: Locale; trail: readonly { name: string; path: string }[] }) {
  const items = [{ name: locale === "zh" ? "首页" : "Home", path: "/" }, ...trail];
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: `${site.url}${localePath(locale, item.path)}` }))
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
