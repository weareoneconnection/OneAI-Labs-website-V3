import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

type TextSet = {
  eyebrow: string; lineOne: string; lineTwo: string; subtitle: string; enter: string;
  discover: string; worlds: string; fieldLabel: string; fieldTitle: string; fieldBody: string;
  architecture: string; mapLabel: string; mapTitle: string; mapBody: string; viewTechnology: string;
  experienceLabel: string; experienceTitle: string; experienceBody: string; experienceAction: string;
  researchLabel: string; researchTitle: string; researchBody: string; researchAction: string;
  closingLabel: string; closingTitle: string; closingAccent: string; closingBody: string;
  explore: string; contact: string; statusResearch: string; statusPlatform: string; statusProduct: string;
};
const copy: Record<Locale, TextSet> = {
  en: {
    eyebrow: "ONEAI LABS  /  THE NEXT FRONTIER",
    lineOne: "Beyond", lineTwo: "intelligence.",
    subtitle: "Into possibility. We explore how intelligence becomes knowledge, creation and meaningful action in the real world.",
    enter: "Discover our world", discover: "Scroll to discover", worlds: "AN EXPLORATION IN SIX ACTS",
    fieldLabel: "01 / A NEW INTELLIGENCE", fieldTitle: "More than a model.", fieldBody: "Intelligence is an evolving field of systems: reasoning, memory, control and action. The value emerges in how they work together.",
    architecture: "Explore our technology", mapLabel: "02 / THE ECOSYSTEM", mapTitle: "Many disciplines. One direction.",
    mapBody: "Explore the independent products, platform capabilities and research frontiers behind OneAI Labs. Connections shown here express a vision, not a claim of production integration.",
    viewTechnology: "Explore architecture",
    experienceLabel: "03 / EXPERIENCE", experienceTitle: "The future should be usable.",
    experienceBody: "TheOne brings intelligence into a product experience. Explore what is available today and distinguish working capabilities from work in progress.",
    experienceAction: "Experience TheOne",
    researchLabel: "04 / RESEARCH FRONTIERS", researchTitle: "Curiosity is infrastructure.",
    researchBody: "From cognitive systems to independent compute research, we publish what we are exploring, what we have tested and what remains to be proven.",
    researchAction: "Enter the research lab",
    closingLabel: "05 / WHAT COMES NEXT", closingTitle: "The future isn't something", closingAccent: "we wait for.",
    closingBody: "It is something we build — thoughtfully, openly and with evidence.",
    explore: "Explore the products", contact: "Start a conversation",
    statusResearch: "INDEPENDENT RESEARCH", statusPlatform: "PLATFORM", statusProduct: "PRODUCT"
  },
  zh: {
    eyebrow: "ONEAI LABS  /  智能新边界",
    lineOne: "超越智能。", lineTwo: "探索无限可能。",
    subtitle: "探索如何让智能成为知识、创造力与真实世界中有意义的行动。",
    enter: "探索 OneAI 世界", discover: "向下探索", worlds: "六幕式品牌探索",
    fieldLabel: "01 / 新一代智能", fieldTitle: "智能，不止于模型。",
    fieldBody: "智能正在成为一个不断演化的系统世界：推理、记忆、治理与行动。真正的价值来自它们如何协同工作。",
    architecture: "探索技术体系", mapLabel: "02 / 技术生态", mapTitle: "多元系统，共同方向。",
    mapBody: "探索 OneAI Labs 的独立产品、平台能力及前沿研究。此处的关联表达技术愿景，并不代表所有系统已完成生产集成。",
    viewTechnology: "查看技术架构",
    experienceLabel: "03 / 真实体验", experienceTitle: "未来，应该触手可及。",
    experienceBody: "TheOne 将智能带入产品体验。了解当前可用能力，以及仍在研发和验证中的部分。",
    experienceAction: "体验 TheOne",
    researchLabel: "04 / 研究前沿", researchTitle: "以好奇心探索未来。",
    researchBody: "从认知系统到独立计算研究，我们公开探索方向、已完成的验证，以及尚待证明的问题。",
    researchAction: "进入研究实验室",
    closingLabel: "05 / 下一段旅程", closingTitle: "未来不是等待而来，", closingAccent: "而是由我们创造。",
    closingBody: "以严谨的工程、开放的探索和可验证的成果，推动智能向前。",
    explore: "探索产品", contact: "开启交流",
    statusResearch: "独立研究", statusPlatform: "平台", statusProduct: "产品"
  }
};

const ecosystem = [
  { name: "OneAI Core", type: "platform", path: "/core", x: "15%", y: "24%" },
  { name: "OneForge", type: "platform", path: "/forge", x: "61%", y: "13%" },
  { name: "TheOne", type: "product", path: "/theone", x: "77%", y: "43%" },
  { name: "OneMission", type: "platform", path: "/mission", x: "24%", y: "69%" },
  { name: "OneField", type: "platform", path: "/field", x: "54%", y: "77%" },
  { name: "OneMind", type: "research", path: "/research", x: "8%", y: "48%" },
  { name: "OneGPU", type: "research", path: "/research", x: "81%", y: "82%" }
] as const;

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
          <Link className="v7-pill v7-pill-dark" href="#intelligence">{t.enter}<ArrowUpRight size={18} aria-hidden="true" /></Link>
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

      <section className="v7-ecosystem" aria-labelledby="v7-map-title">
        <div className="v7-editorial-head">
          <p className="v7-label">{t.mapLabel}</p>
          <h2 id="v7-map-title">{t.mapTitle}</h2>
          <p>{t.mapBody}</p>
        </div>
        <div className="v7-ecosystem-stage" aria-label={locale === "zh" ? "OneAI 生态产品和研究项目链接" : "OneAI ecosystem links"}>
          <div className="v7-ecosystem-guide v7-guide-one" aria-hidden="true" />
          <div className="v7-ecosystem-guide v7-guide-two" aria-hidden="true" />
          <span className="v7-map-center" aria-hidden="true">ONEAI <small>LABS</small></span>
          {ecosystem.map((item, index) => (
            <Link
              key={item.name}
              className={"v7-map-node v7-map-node-" + item.type}
              style={{ left: item.x, top: item.y, animationDelay: index * 0.18 + "s" }}
              href={localePath(locale, item.path)}
            >
              <span className="v7-node-num">{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.name}</strong>
              <span className="v7-node-type">{item.type === "research" ? t.statusResearch : item.type === "platform" ? t.statusPlatform : t.statusProduct}</span>
              <MoveUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
        <Link href={localePath(locale, "/platform")} className="v7-text-link v7-map-cta">{t.viewTechnology}<ArrowRight size={19} aria-hidden="true" /></Link>
      </section>

      <section className="v7-experience" aria-labelledby="v7-experience-title">
        <div className="v7-experience-head">
          <p className="v7-label">{t.experienceLabel}</p>
          <h2 id="v7-experience-title">{t.experienceTitle}</h2>
          <p>{t.experienceBody}</p>
          <a href={site.theOneWebsiteUrl} className="v7-pill v7-pill-light">{t.experienceAction}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="v7-experience-composition" aria-hidden="true">
          <span className="v7-experience-word">TheOne</span>
          <span className="v7-experience-frame v7-frame-back" />
          <span className="v7-experience-frame v7-frame-front"><span className="v7-frame-led" /><span className="v7-frame-trace" /><span className="v7-frame-dot" /></span>
          <span className="v7-experience-caption">INTELLIGENCE / IN MOTION</span>
        </div>
      </section>

      <section className="v7-research" aria-labelledby="v7-research-title">
        <div className="v7-research-copy">
          <p className="v7-label">{t.researchLabel}</p>
          <h2 id="v7-research-title">{t.researchTitle}</h2>
          <p>{t.researchBody}</p>
          <Link className="v7-text-link" href={localePath(locale, "/research")}>{t.researchAction}<ArrowUpRight size={19} aria-hidden="true" /></Link>
        </div>
        <div className="v7-research-visual" aria-hidden="true">
          <div className="v7-research-arc v7-research-arc-one" />
          <div className="v7-research-arc v7-research-arc-two" />
          <span>RESEARCH<br/>IS A<br/><em>FRONTIER.</em></span>
        </div>
      </section>

      <section className="v7-ending" aria-labelledby="v7-ending-title">
        <p className="v7-label">{t.closingLabel}</p>
        <h2 id="v7-ending-title">{t.closingTitle}<br/><em>{t.closingAccent}</em></h2>
        <p>{t.closingBody}</p>
        <div className="v7-ending-actions">
          <Link className="v7-pill v7-pill-light" href={localePath(locale, "/products")}>{t.explore}<ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link className="v7-text-link" href={localePath(locale, "/contact")}>{t.contact}<ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="v7-ending-signature" aria-hidden="true">ONEAI LABS <span>© 2026</span></div>
      </section>
    </div>
  );
}
