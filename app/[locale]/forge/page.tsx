import { ProductDossier } from "@/components/products/ProductDossier";
import { GenesisDirections, ManufacturingTerms, TargetLoop } from "@/components/v10/Genesis";
import { BreadcrumbData } from "@/components/v10/Marks";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "OneForge: LLM Evaluation, Release Approval and Rollback", description: "How OneForge versions data, trains and tests candidates, requires a second person to approve a release, and keeps the previous version ready to return." },
  zh: { title: "OneForge：大模型评测、发布批准与回滚", description: "了解 OneForge 如何管理数据版本、训练并测试候选、要求第二人批准发布，并让前一版本随时可以恢复。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/forge", meta);
}

export default async function ForgePage({ params }: PageParams) {
  const { locale } = await params;
  return <>
    <BreadcrumbData locale={locale} trail={[{ name: "OneForge", path: "/forge" }]} />
    <ProductDossier id="oneforge" locale={locale} context={<div className={`x-page x-${locale}`}>
      <GenesisDirections locale={locale} focus="model" /><TargetLoop locale={locale} /><ManufacturingTerms locale={locale} />
    </div>} />
  </>;
}
