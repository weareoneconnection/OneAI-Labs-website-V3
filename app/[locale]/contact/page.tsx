import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { VisitorPaths } from "@/components/v10/VisitorPaths";
import { site } from "@/lib/constants";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: {
    title: "Contact",
    description: "Tell us the problem you are trying to solve. Engagements start with an assessment, and product access starts today."
  },
  zh: {
    title: "联系我们",
    description: "告诉我们你想解决的问题。合作从一次评估开始，产品则今天就能开通。"
  }
};

const hero = {
  en: {
    eyebrow: "Contact",
    title: "Talk to OneAI Labs",
    description: "Describe the task you want handled and where you are today. We will tell you whether we are the right people for it.",
    ctaLabel: "Email OneAI Labs"
  },
  zh: {
    eyebrow: "联系我们",
    title: "与 OneAI Labs 对话",
    description: "描述你想解决的任务，以及现在到了哪一步。我们会告诉你我们是不是合适的人。",
    ctaLabel: "邮件联系 OneAI Labs"
  }
} as const;

const pilotHero = {
  en: {
    eyebrow: "30-day pilot assessment",
    title: "Start with one accountable workflow.",
    description: "Tell us the workflow, owner, systems and cost of failure. We will assess feasibility before proposing a governed pilot.",
    ctaLabel: "Email OneAI Labs"
  },
  zh: {
    eyebrow: "30 天试点评估",
    title: "从一个责任明确的流程开始。",
    description: "告诉我们流程、负责人、涉及系统和失败成本。我们会先评估可行性，再提出受治理的试点方案。",
    ctaLabel: "邮件联系 OneAI Labs"
  }
} as const;

const researchHero = {
  en: { eyebrow: "Research contact", title: "Question a result, or repeat it.", description: "Tell us which research interests you, what you would like to check and what you would need. Outside replication is the thing our work lacks most.", ctaLabel: "Email OneAI Labs" },
  zh: { eyebrow: "研究联系", title: "质疑一个结果，或者复现它。", description: "告诉我们你关注哪项研究、想核查什么、需要什么条件。外部复现，是我们的工作目前最缺少的部分。", ctaLabel: "邮件联系 OneAI Labs" }
} as const;

const partnerHero = {
  en: { eyebrow: "Partnership", title: "Bring a field, or a long view.", description: "For industry partners, institutions and investors. Tell us what you are responsible for and what you would want to see proven.", ctaLabel: "Email OneAI Labs" },
  zh: { eyebrow: "合作", title: "带来一个领域，或一份长期的眼光。", description: "面向产业伙伴、机构与投资者。告诉我们你负责什么，以及你希望看到什么得到证明。", ctaLabel: "邮件联系 OneAI Labs" }
} as const;

const heroes = { general: hero, pilot: pilotHero, research: researchHero, partner: partnerHero };
type Intent = keyof typeof heroes;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/contact", meta);
}

export default async function ContactPage({ params, searchParams }: PageParams & { searchParams: Promise<{ intent?: string }> }) {
  const { locale } = await params;
  const { intent } = await searchParams;
  const normalizedIntent: Intent = intent && Object.hasOwn(heroes, intent) ? (intent as Intent) : "general";
  const t = heroes[normalizedIntent][locale];

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        ctaHref={`mailto:${site.email}`}
        ctaLabel={t.ctaLabel}
      />
      {normalizedIntent === "general" && <VisitorPaths locale={locale} />}
      <section className="site-shell-narrow py-16 sm:py-20">
        <ContactForm key={normalizedIntent} locale={locale} initialIntent={normalizedIntent} />
      </section>
    </>
  );
}
