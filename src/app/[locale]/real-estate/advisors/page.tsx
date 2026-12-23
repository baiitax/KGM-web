import { AdvisorGrid } from "@/components/real-estate/AdvisorGrid";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { CtaBand } from "@/components/shared/Section";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { pageMeta } from "@/lib/seo";
const INTRO = "Specialists in brokerage, investment and property management, working from Makkah with reach across the Kingdom.";
export const generateMetadata = pageMeta("/real-estate/advisors", "Property Advisors", INTRO, "/images/realestate/majlis.jpg");
export default async function Advisors({ params }: PageProps) {
  const i18n = await getI18n(params);
  const { t } = i18n;
  return (
    <>
      <div className="wrap py-14 md:py-20"><h1 className="h-page font-editorial font-medium">{t("Meet Your KGM Advisors")}</h1><p className="mb-12 mt-4 max-w-2xl text-lg text-muted">{t(INTRO)}</p><AdvisorGrid i18n={i18n} /></div>
      <CtaBand title={t("Not sure who to speak to?")} text={t("Send your brief to the desk and we will match you with the right advisor.")}><PartnerButton path="property">{t("Talk to an Advisor")}</PartnerButton></CtaBand>
    </>
  );
}
