"use client";
import { usePathname } from "next/navigation";
import { LocaleLink, useI18n } from "@/i18n/client";
export function AlAqarSubNav() {
  const { t } = useI18n();
  const path = usePathname().replace(/^\/(en|fr|ar)/, "");
  const links: [string, string][] = [["/real-estate", t("Overview")], ["/real-estate#search", t("Properties")], ["/real-estate#developments", t("Developments")], ["/real-estate#calculator", t("Yield Simulator")], ["/real-estate/advisors", t("Advisors")], ["/real-estate/insights", t("Insights")], ["/real-estate#sell", t("List Your Property")]];
  return (
    <nav aria-label={t("Al-Aqar navigation")} className="border-b border-line bg-white">
      <div className="wrap flex items-center gap-8"><span lang="ar" className="hidden shrink-0 font-calligraphy text-2xl text-kgm-gold-ink md:block">العقار</span>
        <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none]">{links.map(([h, l]) => <li key={h} className="shrink-0"><LocaleLink href={h} aria-current={path === h ? "page" : undefined} className="block border-b-2 border-transparent px-3 py-3.5 text-[0.9375rem] font-medium -outline-offset-2 hover:text-kgm-emerald aria-[current=page]:border-kgm-gold aria-[current=page]:text-kgm-emerald">{l}</LocaleLink></li>)}</ul></div>
    </nav>
  );
}
