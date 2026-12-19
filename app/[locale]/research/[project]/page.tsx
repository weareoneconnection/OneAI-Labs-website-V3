import { railFacts } from "@/lib/omega";
import Link from "next/link";
import { ArrowUpRight, FlaskConical, ShieldCheck, GitBranch, Microscope } from "lucide-react";
import { notFound } from "next/navigation";
import { ProductDossier } from "@/components/products/ProductDossier";
import { BreadcrumbData } from "@/components/v10/Marks";
import { OneGpuTracks } from "@/components/omega/OneGpuTracks";
import { OneYiField } from "@/components/v10/OneYiField";
import { OneYiRelation } from "@/components/v10/OneYiRelation";
import { getEcosystemEntry } from "@/data/ecosystem";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Slug = "onemind" | "onegpu" | "oneyi" | "onehack";
const slugs: Slug[] = ["onemind","onegpu","oneyi","onehack"];
const research = {
  onehack: {
    en:{ eyebrow:"AUTHORISED SECURITY RESEARCH", question:"How can security research produce findings that someone else can repeat?", architecture:"A worker examines source code inside an expiring scope. A separate verifier repeats the check with its own key and signs a receipt. A person reviews the result.", experiments:"Analysis, verification, repair proposals and release checks are implemented and covered by automated tests. We make no claim about detection rates, exploit success, certification or unrestricted testing.", next:"Detection tests on independent, labelled code; authorised assessments; and an outside security review." },
    zh:{ eyebrow:"授权安全研究",question:"安全研究如何得出他人能够重复的发现？",architecture:"执行者在会过期的授权范围内检查源代码，独立的验证器用自己的密钥重新核对并签发收据，最后由人审阅结果。",experiments:"分析、验证、修复建议与发布检查均已实现，并由自动化测试覆盖。我们不对检出率、利用成功率、安全认证或不限范围的测试作出主张。",next:"在独立标注的代码上测试检出能力，开展经授权的评估，并接受外部安全评审。" }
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
  if(project==="oneyi")return pageMetadata(locale,"/research/oneyi",{
    en:{title:"OneYi: Configuration Search with Few Measurements",description:"How OneYi searches thousands of interacting settings with a few measurements, checks every gain on real hardware, and why it refused its two fastest results."},
    zh:{title:"OneYi：用少量测量搜索最优配置",description:"了解 OneYi 如何用少量测量搜索数以万计、相互作用的配置，如何在真实硬件上核查每一分增益，以及它为何拒绝了两个最快的结果。"}
  });
  if(project==="onegpu")return pageMetadata(locale,"/research/onegpu",{
    en:{title:"OneGPU: LLM Inference Engine for Apple Silicon",description:"Runs open language models on Apple GPUs and checks its arithmetic against a precise reference. Speed and error results beside MLX, with every limit stated."},
    zh:{title:"OneGPU：面向 Apple 芯片的大模型推理引擎",description:"在 Apple GPU 上运行开放语言模型，并把运算与精确参照核对。提供与 MLX 对照的速度与误差结果，并写明全部限制。"}
  });
  if(project==="onemind")return pageMetadata(locale,"/research/onemind",{
    en:{title:"OneMind: Multi-Model AI Reasoning Research",description:"Separate AI models solve, criticise and judge the same question, and code checks what can be calculated. See what helped, what failed and what is still open."},
    zh:{title:"OneMind：多模型 AI 推理研究",description:"由不同的 AI 模型分别求解、批评与裁判同一个问题，并用代码核对能够计算的部分。了解哪些有效、哪些失败、哪些仍待解答。"}
  });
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
  const trail=<BreadcrumbData locale={locale} trail={[{name:locale==="zh"?"研究":"Research",path:"/research"},{name:node.name,path:`/research/${project}`}]}/>;
  if(project==="oneyi")return <>{trail}<ProductDossier id="oneyi" locale={locale} figure={<OneYiField locale={locale}/>} context={<OneYiRelation locale={locale}/>}/></>;
  if(project==="onegpu")return <>{trail}<ProductDossier id="onegpu" locale={locale} figure={<OneGpuTracks locale={locale}/>}/></>;
  if(project==="onemind")return <>{trail}<ProductDossier id={project} locale={locale}/></>;
  const content=research.onehack[locale],t=labels[locale];
  return <div className="v8-research-project">{trail}
    <header className="v8-research-project-hero">
      <p className="v8-research-eyebrow"><FlaskConical size={16} aria-hidden="true"/>{content.eyebrow}</p>
      <span className="v8-research-serial">ONEAI / {t.index}</span>
      <h1>{node.name}</h1>
      <p className="v8-research-question">{content.question}</p>
      <span className="v8-research-maturity"><ShieldCheck size={16} aria-hidden="true"/>{railFacts(locale)[node.id].maturity}</span>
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
        <Link href={localePath(locale,"/onehack")}>{t.product}<ArrowUpRight size={17}/></Link>
        <Link href={localePath(locale,"/ecosystem")}><GitBranch size={17}/>{t.explore}</Link>
      </div>
    </section>
  </div>;
}
