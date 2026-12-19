import { MaturityMark } from "@/components/v10/Marks";
import { regenerationLoop, regenerationRoles } from "@/data/strategy/omega";
import { getSystem } from "@/data/strategy/registry";
import type { Locale } from "@/lib/i18n";

const copy = {
  en: { title: "One prepares. The other manufactures.", intro: "AI Recycle OS and OneForge are easily confused. The loop below is where they are meant to meet. Only the steps marked Implemented run today, and only on small examples." },
  zh: { title: "一个负责准备，一个负责制造。", intro: "AI Recycle OS 与 OneForge 容易混淆，下面的循环是它们计划相遇的地方。目前只有标为“已实现”的步骤能够运行，而且只适用于小型样例。" }
} as const;

export function Regeneration({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="om-regen" id="regeneration" aria-labelledby="om-regen-title">
    <div className="x-head"><h2 id="om-regen-title">{t.title}</h2><p>{t.intro}</p></div>
    <dl className="om-roles">{regenerationRoles.map((role) => <div key={role.id}><dt>{getSystem(role.id).name[locale]}</dt><dd>{role.text[locale]}</dd></div>)}</dl>
    <ol>{regenerationLoop.map((step) => <li key={step.name.en}><h3>{step.name[locale]}</h3><p className="om-by">{getSystem(step.by).name[locale]}</p><p>{step.text[locale]}</p><MaturityMark value={step.maturity} locale={locale} /></li>)}</ol>
  </section>;
}
