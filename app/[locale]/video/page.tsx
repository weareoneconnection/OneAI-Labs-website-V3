import { SystemRecord } from "@/components/omega/SystemRecord";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbData, MaturityMark } from "@/components/v10/Marks";
import { departments } from "@/data/strategy/cinema";
import { episodeCovers, featuredEpisode } from "@/data/videoShowcase";
import { site } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "OneVideo — AI-Native Cinematic Production Platform", description: "OneVideo brings script, shots, voice and edit into one production system. Short drama works today; the wider film platform is in development." },
  zh: { title: "OneVideo — AI 原生影视制作平台", description: "OneVideo 把剧本、镜头、声音与剪辑放进同一套制作系统。短剧制作已经可用，更完整的影视平台仍在开发。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/video", meta);
}
const copy = {
  en: {
    kind: "AI-Native Cinematic Production Platform", title: "Direct the story. Let the system carry the production.",
    intro: "A film is thousands of decisions that have to agree with one another. OneVideo keeps them in one place, from the first line of a script to the finished cut. Short drama is the first format it can complete.",
    open: "Open OneVideo", pilot: "Discuss a production", play: "Short drama made with OneVideo", covers: "Covers from other episodes", cover: (n: number) => `Episode cover ${n}`,
    flow: "How an episode is made today", flowIntro: "You stay in the director’s chair. The storyboard waits for your review before any shot is generated.", steps: [["Idea", "One sentence, or your own script"], ["Script", "Beats, characters and dialogue"], ["Storyboard", "You review and change the shots"], ["Shots", "Picture and spoken lines together"], ["Edit", "Remake a shot, trim, caption and grade"], ["Deliver", "An episode marked as AI-generated"]],
    arch: "The production house we are building", archIntro: "Eleven departments of a film production, as one system. Each shows what it does now beside what it is meant to do.", now: "Now", next: "To come", department: "Department", state: "State",
    limits: "Before you rely on it", limitItems: ["Pictures come from outside video models. Faces, hands and motion can still go wrong.", "A character can drift between shots. You can regenerate a shot, and it may take more than one attempt.", "Professional film and television production has not been tested or accepted.", "You are responsible for the rights to your script, likenesses and music."],
    others: "Other industries"
  },
  zh: {
    kind: "AI 原生影视制作平台", title: "你来导演故事，系统承担制作。",
    intro: "一部影片由成千上万个必须彼此一致的决定组成。OneVideo 把它们放在一处，从剧本的第一行，到最终成片。短剧是它最先能够完成的形式。",
    open: "打开 OneVideo", pilot: "洽谈影视制作", play: "使用 OneVideo 制作的短剧", covers: "其他剧集的封面", cover: (n: number) => `剧集封面 ${n}`,
    flow: "今天，一集短剧如何诞生", flowIntro: "导演的位置始终属于你。在生成任何镜头之前，分镜都会先交给你审阅。", steps: [["构想", "一句话，或你自己的剧本"], ["剧本", "节拍、角色与对白"], ["分镜", "由你审阅并修改镜头"], ["镜头", "画面与对白一同生成"], ["剪辑", "重做镜头、裁剪、字幕与调色"], ["交付", "带有 AI 生成标识的一集成片"]],
    arch: "我们正在建造的制作体系", archIntro: "把影视制作的十一个部门做成一套系统。每个部门都并列写明现在能做什么，以及将要做什么。", now: "现在", next: "将来", department: "部门", state: "状态",
    limits: "使用之前，请先了解", limitItems: ["画面由外部视频模型生成，面容、双手与动作仍可能出错。", "角色在不同镜头之间可能走样。你可以重新生成镜头，有时需要不止一次。", "专业电影与电视制作尚未经过测试与验收。", "剧本、肖像与音乐的权利由你负责。"],
    others: "其他产业"
  }
} as const;

export default async function VideoPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  return <article className={`x-page fi x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: "OneVideo", path: "/video" }]} />
    <header className="fi-hero">
      <div><p className="fi-name">OneVideo<span>{t.kind}</span></p><h1>{t.title}</h1><p>{t.intro}</p>
        <nav aria-label="OneVideo"><a className="x-button" href={site.videoUrl} target="_blank" rel="noopener noreferrer">{t.open}<ArrowUpRight size={17} aria-hidden="true" /></a><Link className="x-link" href={localePath(locale, "/contact")}>{t.pilot}</Link></nav></div>
      <figure><video controls playsInline preload="none" poster={featuredEpisode.poster} aria-label={t.play}><source src={featuredEpisode.videoSrc} type="video/mp4" /></video><figcaption>{t.play}</figcaption></figure>
    </header>
    <section className="fi-flow" aria-labelledby="fi-flow"><div className="x-head"><h2 id="fi-flow">{t.flow}</h2><p>{t.flowIntro}</p></div>
      <ol>{t.steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
      <ul className="fi-strip" aria-label={t.covers} tabIndex={0}>{episodeCovers.map((src, i) => <li key={src}><img src={src} alt={t.cover(i + 1)} width={270} height={480} loading="lazy" /></li>)}</ul>
    </section>
    <section className="fi-arch" id="architecture" aria-labelledby="fi-arch"><div className="x-head"><h2 id="fi-arch">{t.arch}</h2><p>{t.archIntro}</p></div>
      <div className="fi-table" role="table" aria-label={t.arch}>
        <div role="row" className="fi-heads"><span role="columnheader">{t.department}</span><span role="columnheader">{t.now}</span><span role="columnheader">{t.next}</span><span role="columnheader">{t.state}</span></div>
        {departments.map((item) => <div role="row" key={item.id}><h3 role="rowheader">{item.name[locale]}</h3><p role="cell"><b>{t.now}</b>{item.now[locale]}</p><p role="cell"><b>{t.next}</b>{item.next[locale]}</p><div role="cell"><MaturityMark value={item.maturity} locale={locale} /></div></div>)}
      </div></section>
    <SystemRecord id="onevideo" locale={locale} />

    <section className="fi-limits" aria-labelledby="fi-limits"><h2 id="fi-limits">{t.limits}</h2><div><ul>{t.limitItems.map((item) => <li key={item}>{item}</li>)}</ul><Link className="x-link" href={localePath(locale, "/industries")}>{t.others}</Link></div></section>
  </article>;
}
