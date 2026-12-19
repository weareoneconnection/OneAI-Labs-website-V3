import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/constants";
import { TheOneFlagship } from "@/components/v9/TheOneFlagship";
import { LivingEcosystem } from "@/components/v8/LivingEcosystem";
import { CognitiveBloom, HorizonSculpture } from "@/components/v8/CinematicArt";
import { ConnectedFuture } from "@/components/v8/ConnectedFuture";
import { V9ActionAndAtlas } from "@/components/v9/V9ActionAndAtlas";
import { localePath, type Locale } from "@/lib/i18n";
import { railFacts, starMap } from "@/lib/omega";

type TextSet = {
  eyebrow: string; lineOne: string; lineTwo: string; subtitle: string; enter: string;
  discover: string; worlds: string; fieldLabel: string; fieldTitle: string; fieldBody: string;
  architecture: string; mapLabel: string; mapTitle: string; mapBody: string; viewTechnology: string;
  researchLabel: string; researchTitle: string; researchBody: string; researchAction: string;
  closingLabel: string; closingTitle: string; closingAccent: string; closingBody: string;
  explore: string; contact: string;
};
const copy: Record<Locale, TextSet> = {
  en: {
    eyebrow: "ONEAI LABS  /  THE NEXT FRONTIER",
    lineOne: "Beyond", lineTwo: "intelligence.",
    subtitle: "Into possibility. OneAI Labs builds foundational systems for intelligence, from cognitive engines and computing to software engineering and governed operations.",
    enter: "Explore TheOne", discover: "Scroll to discover", worlds: "AN EXPLORATION IN SEVEN SCENES",
    fieldLabel: "01 / A NEW INTELLIGENCE", fieldTitle: "More than a model.", fieldBody: "Intelligence is an evolving field of systems: reasoning, memory, control and action. The value emerges in how they work together.",
    architecture: "Explore our technology", mapLabel: "02 / THE ECOSYSTEM", mapTitle: "Many disciplines. One direction.",
    mapBody: "One operating system, six engines, and the services and industries they are meant to serve. Being shown together is not a claim of production integration; each line states what is connected today.",
    viewTechnology: "Explore architecture",
    researchLabel: "05 / RESEARCH FRONTIERS", researchTitle: "Curiosity is infrastructure.",
    researchBody: "From cognitive systems to independent compute research, we publish what we are exploring, what we have tested and what remains to be proven.",
    researchAction: "Enter the research lab",
    closingLabel: "06 / WHAT COMES NEXT", closingTitle: "The future isn't something", closingAccent: "we wait for.",
    closingBody: "It is something we build — thoughtfully, openly and with evidence.",
    explore: "Explore the products", contact: "Start a conversation"
  },
  zh: {
    eyebrow: "ONEAI LABS  /  智能新边界",
    lineOne: "超越智能。", lineTwo: "探索无限可能。",
    subtitle: "OneAI Labs 构建智能的基础系统，涵盖认知引擎、计算研究、软件工程，以及受治理的智能运营。",
    enter: "探索 TheOne", discover: "向下探索", worlds: "七幕式品牌探索",
    fieldLabel: "01 / 新一代智能", fieldTitle: "智能，不止于模型。",
    fieldBody: "智能正在成为一个不断演化的系统世界：推理、记忆、治理与行动。真正的价值来自它们如何协同工作。",
    architecture: "探索技术体系", mapLabel: "02 / 技术生态", mapTitle: "多元系统，共同方向。",
    mapBody: "一个操作系统、六个基础引擎，以及它们所服务的运行服务与产业。同处一图不代表已完成生产集成，每条连线都会说明目前的真实状态。",
    viewTechnology: "查看技术架构",
    researchLabel: "05 / 研究前沿", researchTitle: "以好奇心探索未来。",
    researchBody: "从认知系统到独立计算研究，我们公开探索方向、已完成的验证，以及尚待证明的问题。",
    researchAction: "进入研究实验室",
    closingLabel: "06 / 下一段旅程", closingTitle: "未来不是等待而来，", closingAccent: "而是由我们创造。",
    closingBody: "以严谨的工程、开放的探索和可验证的成果，推动智能向前。",
    explore: "探索产品", contact: "开启交流"
  }
};

function SpectrumArtifact() {
  return (
    <div className="v7-artifact" aria-hidden="true">
      <div className="v7-artifact-light" />
      <div className="v7-artifact-orbit v7-artifact-orbit-a" />
      <div className="v7-artifact-orbit v7-artifact-orbit-b" />
      <div className="v7-artifact-orbit v7-artifact-orbit-c" />
      <div className="v7-artifact-core" />
      <div className="v7-artifact-highlight" />
      <span className="v7-artifact-grain" />
    </div>
  );
}

function FieldVisual() {
  return (
    <div className="v7-field-visual" aria-hidden="true">
      <div className="v7-field-ring v7-field-ring-a" />
      <div className="v7-field-ring v7-field-ring-b" />
      <div className="v7-field-ring v7-field-ring-c" />
      <div className="v7-field-nucleus" />
      <span className="v7-field-satellite v7-field-satellite-a" />
      <span className="v7-field-satellite v7-field-satellite-b" />
      <span className="v7-field-satellite v7-field-satellite-c" />
    </div>
  );
}

export function DigitalFlagship({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className={"v7-home" + (locale === "zh" ? " v7-zh" : "")}>
      <section className="v7-arrival" aria-labelledby="v7-title">
        <div className="v7-arrival-grid" aria-hidden="true" />
        <div className="v7-arrival-copy">
          <p className="v7-kicker"><span className="v7-kicker-rule" />{t.eyebrow}</p>
          <h1 id="v7-title"><span>{t.lineOne}</span><em>{t.lineTwo}</em></h1>
          <p className="v7-arrival-subtitle">{t.subtitle}</p>
          <div className="v9-hero-actions"><a className="v7-pill v7-pill-dark" href={site.theOneWebsiteUrl}>{t.enter}<ArrowUpRight size={18} aria-hidden="true" /></a><Link className="v9-hero-secondary" href={localePath(locale,"/research")}>{t.researchAction}<ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
        <SpectrumArtifact />
        <div className="v7-arrival-bottom"><span>{t.worlds}</span><a href="#intelligence">{t.discover}<ArrowDown size={15} aria-hidden="true" /></a></div>
      </section>

      <section id="intelligence" className="v7-field" aria-labelledby="v7-field-title">
        <div className="v7-field-content">
          <p className="v7-label">{t.fieldLabel}</p>
          <h2 id="v7-field-title">{t.fieldTitle}</h2>
          <p>{t.fieldBody}</p>
          <Link href={localePath(locale, "/platform")} className="v7-text-link">{t.architecture}<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
        <FieldVisual />
        <span className="v7-field-index" aria-hidden="true">ONE / INTELLIGENCE / SYSTEMS</span>
      </section>

      <section className="v81-ecosystem-home" aria-labelledby="v81-ecosystem-title">
        <div className="v81-ecosystem-home-head">
          <p className="v7-label">{t.mapLabel}</p>
          <h2 id="v81-ecosystem-title">{t.mapTitle}</h2>
          <p>{t.mapBody}</p>
        </div>
        <LivingEcosystem locale={locale} map={starMap(locale)} />
      </section>

      <TheOneFlagship locale={locale} />

      <V9ActionAndAtlas locale={locale} facts={railFacts(locale)} />

      <section className="v7-research" aria-labelledby="v7-research-title">
        <div className="v7-research-copy">
          <p className="v7-label">{t.researchLabel}</p>
          <h2 id="v7-research-title">{t.researchTitle}</h2>
          <p>{t.researchBody}</p>
          <Link className="v7-text-link" href={localePath(locale, "/research")}>{t.researchAction}<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
        <CognitiveBloom />
      </section>

      <section className="v7-ending" aria-labelledby="v7-ending-title">
        <p className="v7-label">{t.closingLabel}</p>
        <h2 id="v7-ending-title">{t.closingTitle}<br/><em>{t.closingAccent}</em></h2>
        <p>{t.closingBody}</p>
        <div className="v7-ending-actions">
          <Link className="v7-pill v7-pill-light" href={localePath(locale, "/products")}>{t.explore}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link className="v7-text-link" href={localePath(locale, "/contact")}>{t.contact}<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <HorizonSculpture />
      </section>

      <ConnectedFuture locale={locale} />
    </div>
  );
}
