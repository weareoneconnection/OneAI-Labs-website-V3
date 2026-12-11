import Link from "next/link";
import { ArrowUpRight, FlaskConical, ShieldCheck, GitBranch, Microscope } from "lucide-react";
import { notFound } from "next/navigation";
import { getEcosystemEntry } from "@/data/ecosystem";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Slug = "onemind" | "onegpu" | "onehack";
const slugs: Slug[] = ["onemind","onegpu","onehack"];
const research = {
  onemind: {
    en:{ eyebrow:"COGNITIVE SYSTEMS RESEARCH", question:"How can intelligence reason, remember and act with verifiable continuity?", architecture:"Cognitive planning, causal reasoning, governed memory and trusted execution interfaces.", experiments:"Protocol and shadow-evaluation work exists; live cross-service consent and independent cognitive-benefit measurements remain to be demonstrated.", next:"Independently measured improvement, consent validation and reproducible cross-engine tasks." },
    zh:{ eyebrow:"认知系统研究",question:"如何让智能在推理、记忆和行动之间实现可验证的连续性？",architecture:"认知规划、因果推理、受治理记忆与可信执行接口。",experiments:"已开展接口协议和 Shadow 评测基础工作，但跨服务 Consent 联调及独立认知收益尚待真实验证。",next:"独立认知收益测量、授权验证和可复现的跨引擎任务。" }
  },
  onegpu: {
    en:{ eyebrow:"INDEPENDENT COMPUTE RESEARCH",question:"Can a software-first compute architecture become a credible path toward future AI hardware?",architecture:"OneISA, simulator, compiler and compute API as independent research components.",experiments:"Architecture and testing roadmap are research activities; no certified hardware benchmark or production integration with TheOne / OneForge is claimed.",next:"Reproducible compiler/simulator conformance tests, real workloads and a separately validated hardware feasibility path." },
    zh:{ eyebrow:"独立计算研发",question:"软件优先的计算体系，能否成为通向下一代 AI 硬件的可靠路径？",architecture:"OneISA、模拟器、编译器及计算接口构成相互独立的研究模块。",experiments:"目前属于架构和验证研究，不宣称已有硬件性能认证或已与 TheOne、OneForge 生产集成。",next:"可复现的编译器/模拟器一致性测试、真实工作负载和独立验证的硬件可行性研究。" }
  },
  onehack: {
    en:{ eyebrow:"AUTHORIZED SECURITY RESEARCH",question:"How can security research produce reproducible findings under explicit operator authority?",architecture:"Scoped assessments, finding quality, controlled tooling, verification and audit evidence.",experiments:"The OneHack product project has repository and service work; no unverified exploit success, certification or unrestricted testing is asserted here.",next:"Authorized controlled assessments, reproducible detection measurements and independent security reviews." },
    zh:{ eyebrow:"授权安全研究",question:"安全研究如何在明确授权下形成可复现、可审查的发现？",architecture:"受限评估、检测质量、受控工具、结果验证与审计证据。",experiments:"OneHack 已开展仓库及服务研发，但不宣称未经验证的利用成功率、安全认证或不限范围的测试能力。",next:"授权范围内的受控评估、可复现检测指标与独立安全审查。" }
  }
} as const;

const labels = {
  en:{ index:"ONEAI RESEARCH / PROJECT", question:"Research question", architecture:"Research architecture", evidence:"Current evidence & limits", future:"Next frontier", product:"Product perspective", back:"Back to research", explore:"Explore repository or product",note:"Research content is editorial, not a production release or independently verified benchmark." },
  zh:{ index:"ONEAI RESEARCH / 研究专题",question:"研究问题",architecture:"研究架构",evidence:"现有证据与限制",future:"下一阶段",product:"产品视角",back:"返回研究首页",explore:"查看相关产品",note:"本页面为研究介绍，不代表生产发布，也不等于经过独立核验的性能基准。" }
} as const;

type ResearchParams = {params: Promise<{locale: Locale; project:string}>};
export function generateStaticParams(){return slugs.flatMap(project=>[{project,locale:"en"},{project,locale:"zh"}]);}
export async function generateMetadata({params}:ResearchParams){
  const {locale,project}=await params;
  const node=getEcosystemEntry(project);
  if(!node||!slugs.includes(project as Slug))return {};
  return pageMetadata(locale,`/research/${project}`,{
    en:{title:`${node.name} Research · OneAI Labs`,description:node.summary.en},
    zh:{title:`${node.name} 研究专题 · OneAI Labs`,description:node.summary.zh}
  });
}
export default async function ResearchProjectPage({params}:ResearchParams){
  const {locale,project}=await params;
  if(!slugs.includes(project as Slug))notFound();
  const node=getEcosystemEntry(project);
  if(!node)notFound();
  const content=research[project as Slug][locale],t=labels[locale];
  return <main className="v8-research-project">
    <header className="v8-research-project-hero">
      <p className="v8-research-eyebrow"><FlaskConical size={16} aria-hidden="true"/>{content.eyebrow}</p>
      <span className="v8-research-serial">ONEAI / {t.index}</span>
      <h1>{node.name}</h1>
      <p className="v8-research-question">{content.question}</p>
      <span className="v8-research-maturity"><ShieldCheck size={16} aria-hidden="true"/>{node.stage[locale]}</span>
    </header>
    <section className="v8-research-parts">
      {[{title:t.question,body:content.question},{title:t.architecture,body:content.architecture},{title:t.evidence,body:content.experiments},{title:t.future,body:content.next}].map((part,i)=><article key={part.title}>
        <span className="v8-research-number">0{i+1} / 04</span>
        <div><h2>{part.title}</h2><p>{part.body}</p></div>
      </article>)}
    </section>
    <section className="v8-research-boundary"><p className="v7-deep-eyebrow"><Microscope size={16} aria-hidden="true"/> VALIDATION / EVIDENCE</p>
      <h2>{locale==="zh"?"研究，需要可复现的证据。":"Research earns trust through evidence."}</h2>
      <p>{node.boundary[locale]}</p><p>{t.note}</p>
      <div className="v8-research-actions"><Link href={localePath(locale,"/research")}>{t.back}<ArrowUpRight size={17}/></Link>
        {project==="onehack"&&<Link href={localePath(locale,"/onehack")}>{t.product}<ArrowUpRight size={17}/></Link>}
        <Link href={localePath(locale,"/ecosystem")}><GitBranch size={17}/>{t.explore}</Link>
      </div>
    </section>
  </main>;
}
