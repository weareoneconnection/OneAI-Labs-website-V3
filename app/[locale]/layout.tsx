import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollFocus } from "@/components/layout/ScrollFocus";
import { Footer } from "@/components/layout/Footer";
import { ReferralTracker } from "@/components/analytics/ReferralTracker";
import { organizationSchema, websiteSchema } from "@/lib/identity";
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
  en: "OneAI Labs builds TheOne, an AI agent workspace with human approval, and publishes research on LLM inference, reasoning and optimisation, including the results that failed.",
  zh: "OneAI Labs 开发由人批准关键行动的 AI 智能体工作空间 TheOne，并公开大模型推理、推理协作与优化研究，包括失败的结果。"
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
      site: "@WAOConnectOne",
      card: "summary_large_image",
      title: "OneAI Labs",
      description: locale === "zh" ? "面向真实世界的智能基础设施" : "Intelligence Infrastructure for Real Work",
      images: [socialImage]
    }
  };
}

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
        {gaId ? <><GoogleAnalytics gaId={gaId} /><ReferralTracker locale={locale} /></> : null}
      </body>
    </html>
  );
}
