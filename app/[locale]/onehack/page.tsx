import { ProductDossier } from "@/components/products/ProductDossier";
import { pageMetadata, type PageParams } from "@/lib/seo";

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/onehack", {
    en: { title: "OneHack — Authorized Security Research | OneAI Labs", description: "OneHack examines code its users own or are authorised to test. A separate verifier repeats each check before signing, and a person decides what to fix." },
    zh: { title: "OneHack — 授权安全研究 | OneAI Labs", description: "OneHack 检查使用者拥有或获准测试的代码。独立验证器重新核对后才签发收据，由人决定修复什么。" }
  });
}

export default async function OneHackPage({ params }: PageParams) {
  const { locale } = await params;
  return <ProductDossier id="onehack" locale={locale} />;
}
