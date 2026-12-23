import { IsicExplorer } from "@/components/services/IsicExplorer";
import { ISIC_SECTORS, ISIC_TOTAL, RECORD_PAGES } from "@/data/services-and-isic";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";

const INTRO = "Search KGM's registered activities by ISIC code, keyword or sector, and check the official record.";
export const generateMetadata = pageMeta("/services/business-activities", "Registered Business Activities", INTRO);

export default async function Activities({ params }: PageProps) {
  const { t, tr } = await getI18n(params);
  return (
    <div className="wrap py-12 md:py-16">
      <LocaleLink href="/services" className="link text-sm">{t("Services")}</LocaleLink>
      <h1 className="h-page mt-3">{t("Registered Business Activities")}</h1>
      <p className="mb-10 mt-4 max-w-2xl text-lg text-muted">{t(INTRO)}</p>
      <IsicExplorer sectors={tr(ISIC_SECTORS)} pages={RECORD_PAGES} total={ISIC_TOTAL} />
    </div>
  );
}
