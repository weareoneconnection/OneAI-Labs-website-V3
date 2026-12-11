import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/constants";
import { htmlLang, isLocale, locales, type Locale } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

// A monospace accent for eyebrows, labels and figures. On an infrastructure product
// these read as instrument output rather than marketing copy — which is the point.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  variable: "--font-mono"
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const rootDescription: Record<Locale, string> = {
  en: "OneAI Labs explores what comes after AI: research, intelligent systems, cognition, trusted execution and real-world technology. Beyond intelligence. Into possibility.",
  zh: "OneAI Labs 探索智能的新边界，以认知研究、可信执行、计算技术与真实产品，推动智能走向更广阔的可能。"
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const socialImage = `${site.url}/opengraph-image`;

  return {
    title: {
      default: locale === "zh" ? "OneAI Labs | 超越智能，探索无限可能" : "OneAI Labs | Beyond Intelligence. Into Possibility.",
      template: "%s | OneAI Labs"
    },
    description: rootDescription[locale],
    keywords: ["OneAI Labs", "Governed AI", "AI SaaS", "AI Agent Systems", "OneAI Core", "OneForge", "TheOne", "OneMission", "OneClaw", "OneField", "OneMind research", "OneGPU research", "AI operating platform", "durable missions", "independent verification", "enterprise AI", "AI agents", "OneVideo Studio", "Construction AI"],
    metadataBase: new URL(site.url),
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: locale === "zh" ? "/zh" : "/",
      languages: { en: "/", "zh-CN": "/zh" }
    },
    openGraph: {
      title: "OneAI Labs",
      description: locale === "zh" ? "超越智能，探索无限可能" : "Beyond Intelligence. Into Possibility.",
      url: locale === "zh" ? `${site.url}/zh` : site.url,
      siteName: "OneAI Labs",
      type: "website",
      images: [{ url: socialImage, width: 1200, height: 630, alt: site.name }]
    },
    twitter: {
      card: "summary_large_image",
      title: "OneAI Labs",
      description: locale === "zh" ? "面向真实世界的智能基础设施" : "Intelligence Infrastructure for Real Work",
      images: [socialImage]
    }
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  description: "Intelligence infrastructure for real-world AI: model access, governed control, durable work, trusted memory and independent verification.",
  foundingDate: "2026-05-18",
  identifier: site.registrationNo,
  address: {
    "@type": "PostalAddress",
    addressCountry: site.jurisdiction
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    url: `${site.url}/contact`
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@type": "Organization", name: site.name, url: site.url },
  inLanguage: ["en", "zh-CN"]
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={htmlLang(locale)} className={`${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Navbar locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
