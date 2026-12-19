import { answers, type AnswerId } from "@/data/answers";
import { articles } from "@/data/insights";
import { getSystem, maturity } from "@/data/strategy/registry";
import { site } from "@/lib/constants";
import { articleUrl } from "@/lib/insights";

export const dynamic = "force-static";

/** A short map of the site for assistants that look for one. It repeats the pages and adds nothing to them. */
export function GET() {
  const page = (path: string) => `${site.url}${path}`;
  const systems = (Object.keys(answers) as AnswerId[]).map((id) => { const system = getSystem(id); return `- [${system.name.en}](${page(system.href!)}): ${answers[id].what.en} Maturity: ${maturity[system.maturity].label.en.toLowerCase()}.`; });
  const body = [
    "# OneAI Labs", "",
    `> ${site.legalName} is a Malaysian AI company at oneailabs.ai. It develops TheOne, an AI agent workspace, and researches inference, reasoning and optimisation.`, "",
    "Other companies use the name OneAI. This file describes only the one at oneailabs.ai. No system here has passed production acceptance, and no result has been repeated by an outside party.", "",
    "## Systems", ...systems, "",
    "## Evidence", `- [Research evidence center](${page("/research/evidence")}): measured, failed and refused results with their limits.`, `- [Vision white paper](${page("/vision")}): research programme and open questions.`, `- [Intelligence Atlas](${page("/ecosystem")}): which systems are connected today.`, "",
    "## Articles", ...articles.map((item) => `- [${item.title.en}](${articleUrl(item.slug, "en")}): ${item.description.en}`), "",
    "## Company", `- [Company](${page("/company")})`, `- [Contact](${page("/contact")})`, `- [简体中文](${page("/zh")})`, ""
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
