import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConnectedRibbon } from "@/components/v8/CinematicArt";
import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    label:"06 / THE CONNECTED FUTURE",
    title:"Intelligence creates possibility.",
    accent:"Connection gives it direction.",
    description:"What comes next is more than intelligent technology. It is a future shaped by people, ideas, coordination and shared purpose.",
    network:"WAOC", networkRole:"A connection and coordination network", networkAction:"Explore the network",
    manifesto:"We Are One Connection", manifestoRole:"A manifesto about connection and collective possibility", manifestoAction:"Read the manifesto",
    vision:"Explore Our Ultimate Vision", visionAction:"Read the Vision White Paper",
    note:"These are related destinations and a shared editorial vision—not a claim of deployed system interoperability."
  },
  zh: {
    label:"06 / 连接的未来",
    title:"智能创造可能。",
    accent:"连接赋予方向。",
    description:"未来不仅属于智能技术，也来自人与人、组织、知识、行动以及共同愿景之间的可信连接。",
    network:"WAOC", networkRole:"连接与协调网络", networkAction:"探索连接网络",
    manifesto:"We Are One Connection", manifestoRole:"关于连接与共同可能的愿景宣言", manifestoAction:"阅读连接宣言",
    vision:"探索我们的终极愿景", visionAction:"阅读愿景白皮书",
    note:"这两个入口表达关联品牌与共同愿景，并不代表彼此已经实现生产级技术互联。"
  }
} as const;

export function ConnectedFuture({locale}:{locale:Locale}) {
  const t=copy[locale];
  return <section className="v82-future-vision" aria-labelledby="v82-future-title">
    <div className="v82-future-copy">
      <p className="v7-label">{t.label}</p>
      <h2 id="v82-future-title">{t.title}<br/><em>{t.accent}</em></h2>
      <p>{t.description}</p>
    </div>
    <ConnectedRibbon />
    <nav className="v82-future-links" aria-label={locale==="zh"?"关联品牌与理念":"Connected future destinations"}>
      <a href="https://www.waoc.io/" target="_blank" rel="noopener noreferrer">
        <small>01 / THE NETWORK</small><strong>{t.network}</strong><span>{t.networkRole}</span><span className="v82-future-action">{t.networkAction}<ArrowUpRight size={17} aria-hidden="true"/></span>
      </a>
      <a href="https://www.weareoneconnection.org/" target="_blank" rel="noopener noreferrer">
        <small>02 / THE MANIFESTO</small><strong>{t.manifesto}</strong><span>{t.manifestoRole}</span><span className="v82-future-action">{t.manifestoAction}<ArrowUpRight size={17} aria-hidden="true"/></span>
      </a>
    </nav>
    <Link className="vision-entry" href={localePath(locale,"/vision")}><strong>{t.vision}</strong><span>{t.visionAction}<ArrowUpRight size={17} aria-hidden="true"/></span></Link>
    <p className="v82-future-note">{t.note}</p>
  </section>;
}
