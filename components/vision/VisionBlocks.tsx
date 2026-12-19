import { figureMeta, figureSrc, type EditionId } from "@/lib/vision/load";
import { inline, STATUS, type Block, type Inline as InlineToken, type StatusCode } from "@/lib/vision/parse.mjs";
import type { Locale } from "@/lib/i18n";

export function Status({ code, locale }: { code: StatusCode; locale: Locale }) {
  return <span className={`vp-status vp-status-${code}`}><i aria-hidden="true" />{STATUS[code][locale]}</span>;
}

export function Inline({ text, locale }: { text: string; locale: Locale }) {
  const render = (token: InlineToken, key: number): React.ReactNode => {
    switch (token.t) {
      case "text": return token.v;
      case "b": return <strong key={key}>{token.c.map(render)}</strong>;
      case "i": return <em key={key}>{token.c.map(render)}</em>;
      case "status": return <Status key={key} code={token.v} locale={locale} />;
      case "url": return <a key={key} className="vp-url" href={token.href} {...(token.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{token.v}</a>;
      default: return <a key={key} className={token.t === "cite" ? "vp-cite" : "vp-ref"} href={token.href}>{token.v}</a>;
    }
  };
  return <>{inline(text).map(render)}</>;
}

export function VisionFigure({ n, id, locale, edition }: { n: number; id: string; locale: Locale; edition: EditionId }) {
  const meta = figureMeta(n, edition);
  const src = figureSrc(n, locale, edition);
  const zh = locale === "zh";
  const label = zh ? `图 ${n}` : `Figure ${n}`;
  return <figure id={id} className={meta.dark ? "vp-figure vp-figure-dark" : "vp-figure"}>
    <div className="vp-figure-scroll" role="group" tabIndex={0} aria-label={zh ? `${label}，可横向滚动` : `${label}, scrolls sideways`}>
      <img src={src} width={900} height={meta.h} loading="lazy" decoding="async" alt={meta[locale]} />
    </div>
    <figcaption><span><strong>{label}</strong> {meta[locale]}</span>
      <a href={src} data-vision-zoom={label} aria-label={zh ? `放大${label}` : `Enlarge ${label}`}>{zh ? "放大" : "Enlarge"}</a>
    </figcaption>
  </figure>;
}

export function VisionBlock({ block, locale, edition }: { block: Block; locale: Locale; edition: EditionId }) {
  const zh = locale === "zh";
  const t = (text: string) => <Inline text={text} locale={locale} />;
  switch (block.type) {
    case "p": return <p>{t(block.text)}</p>;
    case "h3": return <h3 id={block.id}>{t(block.text)}<a className="vp-anchor" href={`#${block.id}`} aria-label={zh ? "本节链接" : "Link to this section"}>#</a></h3>;
    case "ul": return <ul>{block.items.map((item, i) => <li key={i}>{t(item)}</li>)}</ul>;
    case "ol": return <ol>{block.items.map((item, i) => <li key={i}>{t(item)}</li>)}</ol>;
    case "figure": return <VisionFigure n={block.n} id={block.id} locale={locale} edition={edition} />;
    case "table": {
      const caption = block.number ? (zh ? `表 ${block.number}` : `Table ${block.number}`) : undefined;
      return <div className="vp-table" id={block.id ?? undefined} role="group" tabIndex={0} aria-label={caption ?? (zh ? "表格" : "Table")}>
        <table>{caption && <caption>{caption}</caption>}
          <thead><tr>{block.head.map((cell, i) => cell ? <th key={i} scope="col">{t(cell)}</th> : <td key={i} />)}</tr></thead>
          <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th key={j} scope="row">{t(cell)}</th> : <td key={j}>{t(cell)}</td>)}</tr>)}</tbody>
        </table>
      </div>;
    }
    case "rq": return <section className="vp-rq" id={block.id}>
      <h3><span>{block.n}</span>{t(block.question)}</h3>
      <dl>{block.rows.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{t(detail)}</dd></div>)}</dl>
    </section>;
    case "refs": return <ol className="vp-refs">{block.items.map((item) => <li key={item.n} id={`ref-${item.n}`} value={item.n}>{t(item.text)}</li>)}</ol>;
    case "formula": return <div className="vp-formula" role="group" tabIndex={0} aria-label={zh ? "公式" : "Formula"}>{block.lines.map((line, i) => <p key={i}>{t(line)}</p>)}</div>;
    default: return <div className={`vp-${block.type}`}>{block.lines.map((line, i) => <p key={i}>{t(line)}</p>)}</div>;
  }
}
