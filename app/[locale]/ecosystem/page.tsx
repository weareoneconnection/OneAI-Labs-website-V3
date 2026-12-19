import { IntelligenceAtlas } from "@/components/v8/IntelligenceAtlas";
import { BreadcrumbData } from "@/components/v10/Marks";
import { OperatingArchitecture } from "@/components/v10/OperatingArchitecture";
import { GrowthDimensions, StrategicArchitecture } from "@/components/v10/StrategicArchitecture";
import { railFacts } from "@/lib/omega";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: { title: "The Intelligence Atlas.", description: "Two maps of OneAI Labs. The first shows the systems that run today and the state of every connection between them. The second shows where the work is meant to lead.", nav: "On this page", links: [["#current", "Current operating architecture"], ["#strategic", "Strategic intelligence architecture"], ["#directory", "Directory of systems"]], directory: "Directory of systems", directoryNote: "Search every platform, product and research project." },
  zh: { title: "智能技术图谱。", description: "这里有两张 OneAI Labs 的地图。第一张展示目前运行的系统，以及它们之间每条连接的状态；第二张展示这些工作要通往何处。", nav: "本页内容", links: [["#current", "当前运行架构"], ["#strategic", "战略智能架构"], ["#directory", "系统目录"]], directory: "系统目录", directoryNote: "搜索全部平台、产品与研究项目。" }
} as const;
const meta = {
  en: { title: "Intelligence Atlas", description: "The OneAI Labs operating architecture, with the status of every connection, and the long-term strategic architecture from research engines to future horizons." },
  zh: { title: "智能技术图谱", description: "OneAI Labs 当前运行架构与每条连接的状态，以及从研究引擎到未来视野的长期战略架构。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/ecosystem", meta);
}
export default async function EcosystemPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  return <><div className={`x-page x-atlas x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: meta[locale].title, path: "/ecosystem" }]} />
    <header className="x-atlas-hero"><h1>{t.title}</h1><p>{t.description}</p>
      <nav aria-label={t.nav}>{t.links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav></header>
    <OperatingArchitecture locale={locale} />
    <StrategicArchitecture locale={locale} />
    <GrowthDimensions locale={locale} />
    <section className="x-directory" id="directory" aria-labelledby="x-directory-title">
      <div className="x-head"><h2 id="x-directory-title">{t.directory}</h2><p>{t.directoryNote}</p></div>
    </section>
  </div>
  <div className="x-directory-body"><IntelligenceAtlas locale={locale} facts={railFacts(locale)} /></div>
  </>;
}
