import { LuFileText } from "react-icons/lu";
import { InsightReader } from "@/components/real-estate/InsightReader";
import { INSIGHTS, RE_REPORTS } from "@/data/saudi-and-realestate";
import { getI18n, type PageProps } from "@/i18n/server";
import { wa } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
const INTRO = "Editorial analysis of Saudi real-estate markets, yields and Vision 2030 opportunity.";
export const generateMetadata = pageMeta("/real-estate/insights", "KGM Insights", INTRO, "/images/realestate/dev-tower.jpg");
export default async function Insights({ params }: PageProps) {
  const { t, tr } = await getI18n(params);
  return (
    <>
      <div className="wrap py-14 md:py-20"><h1 className="h-page font-editorial font-medium">{t("KGM Insights")}</h1><p className="mb-12 mt-4 max-w-2xl text-lg text-muted">{t(INTRO)}</p><InsightReader items={tr(INSIGHTS)} /></div>
      <section className="border-t border-line bg-white"><div className="wrap section"><h2 className="h-section font-editorial font-medium">{t("Market Reports")}</h2><p className="mt-3 max-w-2xl text-lg text-muted">{t("Prepared by the Saudi desk on request, scoped to the city and asset type you are considering.")}</p>
        <ul className="mt-9 border-t border-line">{tr(RE_REPORTS).map((r) => <li key={r} className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5"><span className="flex items-center gap-4 font-display text-lg font-semibold"><LuFileText aria-hidden="true" className="size-6 text-kgm-gold-muted" />{r}</span><a href={wa(t("Hello KGM Saudi Desk, please send me the {name}.", { name: r }))} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">{t("Request this report")}</a></li>)}</ul></div></section>
    </>
  );
}
