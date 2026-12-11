import { FlagshipHero } from "@/components/v6/FlagshipHero";
import { EditorialDestinations } from "@/components/v6/EditorialDestinations";
import type { PageParams } from "@/lib/seo";

/**
 * V6: intentionally restrained. The architecture is the homepage experience;
 * product inventory, evidence, demos, pricing and R&D live on deep pages.
 */
export default async function HomePage({ params }: PageParams) {
  const { locale } = await params;
  return (
    <>
      <FlagshipHero locale={locale} />
      <EditorialDestinations locale={locale} />
    </>
  );
}
