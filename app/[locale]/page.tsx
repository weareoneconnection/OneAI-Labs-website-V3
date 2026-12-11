import { DigitalFlagship } from "@/components/v7/DigitalFlagship";
import type { PageParams } from "@/lib/seo";

/** V7 digital flagship: six editorial scenes, bilingual, with truthful maturity labels. */
export default async function HomePage({ params }: PageParams) {
  const { locale } = await params;
  return <DigitalFlagship locale={locale} />;
}
