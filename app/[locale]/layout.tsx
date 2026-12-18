import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollFocus } from "@/components/layout/ScrollFocus";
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
  en: "ONEAI LABS SDN. BHD. develops intelligence infrastructure for governed AI work, connecting models, cognitive control, durable execution, consent, trusted memory and independently verifiable evidence.",
  zh: "ONEAI LABS SDN. BHD. 构建面向真实工作的智能基础设施，连接模型、认知治理、持久执行、授权与可信记忆及独立验证证据。"
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const socialImage = `${site.url}/opengraph-image`;

  return {
    title: {
      default: locale === "zh" ? "OneAI Labs | 面向真实世界的智能基础设施" : "OneAI Labs | Intelligence Infrastructure for Real Work",
      template: "%s | OneAI Labs"
    },
    description: rootDescription[locale],
    keywords: ["OneAI Labs", "Governed AI", "AI SaaS", "AI Agent Systems", "OneAI Core", "OneForge", "TheOne", "OneMission", "OneClaw", "OneField", "OneMind research", "OneGPU research", "AI operating platform", "durable missions", "independent verification", "enterprise AI", "AI agents", "OneVideo", "OneYi", "Embodied intelligence", "Construction AI"],
    metadataBase: new URL(site.url),
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    alternates: {
      canonical: locale === "zh" ? "/zh" : "/",
      languages: { en: "/", "zh-CN": "/zh", "x-default": "/" }
    },
    openGraph: {
      title: "OneAI Labs",
      description: locale === "zh" ? "面向真实世界的智能基础设施" : "Intelligence Infrastructure for Real Work",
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
        <ScrollFocus />
        <Footer locale={locale} />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
