import Image from "next/image";
import { LuInfo } from "react-icons/lu";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { AlAqarProvider } from "@/components/real-estate/AlAqarProvider";
import { CityExplorer } from "@/components/real-estate/CityExplorer";
import { ListPropertyDrawer } from "@/components/real-estate/ListPropertyDrawer";
import { AlAqarSearch } from "@/components/real-estate/AlAqarSearch";
import { SaudiYieldSimulator } from "@/components/real-estate/SaudiYieldSimulator";
import { AnimatedMetric } from "@/components/shared/AnimatedMetric";
import { Icon } from "@/components/shared/Icon";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { PageHero, SectionHead } from "@/components/shared/Section";
import { AMENITIES, BUDGETS, CITIES, CITY_NAMES, DEVELOPMENTS, FAQ_REALESTATE, LIFESTYLES, PROPERTIES, PROPERTY_TYPES, RE_BENCHMARKS, RE_SELL, RE_SERVICES, RE_VALUES, STATUS } from "@/data/saudi-and-realestate";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { sar, wa } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

const INTRO = "Premium homes, investment opportunities and commercial properties across the Kingdom — guided by KGM's advisory expertise.";
export const generateMetadata = pageMeta("/real-estate", "Al-Aqar Saudi Real Estate", INTRO, "/images/realestate/dev-villa.jpg");

export default async function RealEstate({ params }: PageProps) {
  const { locale, t, tr } = await getI18n(params);
  const status = tr(STATUS), cities = tr(CITIES), types = tr(PROPERTY_TYPES);
  return (
    <AlAqarProvider>
      <PageHero saudi title={t("Where Saudi Vision Meets Exceptional Real Estate")} intro={t(INTRO)} image="/images/realestate/dev-villa.jpg" badge={<p lang="ar" dir="rtl" className="mb-5 w-fit font-calligraphy text-5xl leading-normal text-kgm-gold">العقار</p>}>
        <a href="#search" className="btn btn-gold">{t("Search Properties")}</a>
        <PartnerButton path="property" className="btn btn-ghost">{t("Talk to an Advisor")}</PartnerButton>
      </PageHero>
      <section aria-labelledby="bench" className="border-b border-line bg-sa-sand-tint">
        <div className="wrap grid gap-x-14 gap-y-7 py-10 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 id="bench" className="flex gap-2.5 font-sans text-base font-semibold leading-snug tracking-normal text-kgm-gold-ink"><LuInfo aria-hidden="true" className="mt-0.5 size-5 shrink-0" />{t("Indicative Advisory Portfolio & Vision 2030 Market Benchmarks")}</h2><p className="mt-2 text-[0.9375rem] text-muted">{t("The figures and listings on this page are illustrative. They show what our desk advises on and are not live offers or guaranteed returns.")} <PartnerButton path="property" className="link">{t("Contact our Makkah Desk for live off-market inventory.")}</PartnerButton></p></div>
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">{tr(RE_BENCHMARKS).map((b) => <div key={b.label} className="flex flex-col-reverse justify-end"><dt className="text-sm text-muted">{b.label}</dt><dd className="font-display text-2xl font-semibold"><AnimatedMetric metric={b} /></dd></div>)}</dl>
        </div>
      </section>
      <section className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white">
        <Image src="/images/realestate/majlis.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" /><span className="absolute inset-0 -z-10 bg-kgm-obsidian/80" />
        <figure className="wrap py-16 md:py-24"><blockquote className="max-w-4xl font-editorial text-3xl leading-snug md:text-5xl md:leading-tight">{t("Hospitality is not an amenity. It is part of the way we live.")}</blockquote><figcaption className="mt-7 max-w-2xl text-lg text-slate-200">{t("Every engagement begins the Saudi way — with gahwa, dates and unhurried conversation. We listen first, then guide with honesty.")}</figcaption></figure>
      </section>
      <section id="search" className="wrap section"><SectionHead editorial title={t("Find Your Next Address")} intro={t("Filter by purpose, city, type and budget. Select up to three to compare side by side.")} />
        <AlAqarSearch properties={tr(PROPERTIES)} labels={{ cities, types, life: tr(LIFESTYLES), budgets: BUDGETS, cityNames: tr(CITY_NAMES), status, amenities: tr(AMENITIES) }} /></section>
      <section id="developments" className="border-y border-line bg-white"><div className="wrap section"><SectionHead editorial title={t("Premium Developments")} intro={t("Signature communities and towers shaping the new Saudi skyline.")} />
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {tr(DEVELOPMENTS).map((d) => (
            <li key={d.id}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-panel"><Image src={`/images/realestate/${d.image}.jpg`} alt="" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover" /><span className="tag absolute start-3 top-3 bg-white/95">{status[d.status]}</span></div>
              <h3 className="mt-5 font-editorial text-2xl font-medium">{d.name}</h3><p className="text-muted">{d.city} · {d.types}</p><p className="mt-3">{d.text}</p>
              <dl className="num mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-3">
                {([[t("From"), sar(d.from, locale)], [t("Completion"), d.completion], [t("Units"), String(d.units)], d.grossYield && [t("Gross Yield"), `${d.grossYield}%`], d.score && [t("KGM rating"), `${d.score}/10`]].filter(Boolean) as [string, string][]).map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold"><bdi>{v}</bdi></dd></div>)}
              </dl>
              {d.note && <p className="mt-4 rounded-control bg-kgm-gold-tint px-4 py-3 text-sm text-kgm-gold-ink">{d.note}</p>}
              <a href={wa(t("Hello KGM Saudi Desk, I would like to register interest in {name}.", { name: d.name }))} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm mt-5">{t("Register interest")}</a>
            </li>
          ))}
        </ul></div></section>
      <section id="calculator" className="wrap section"><SectionHead editorial title={t("Saudi yield simulator")} intro={t("Set the price, yield, maintenance and holding period to see net yield and cash returned year by year.")} /><SaudiYieldSimulator /></section>
      <section id="cities" className="border-y border-line bg-white"><div className="wrap section"><SectionHead editorial title={t("Explore Saudi Cities")} intro={t("From the capital to the Red Sea coast — discover property markets shaped by Vision 2030.")} /><CityExplorer cities={cities} /></div></section>
      <section className="wrap section"><SectionHead editorial title={t("Serving You, The Saudi Way")} intro={t("From majlis-style consultation to complete ownership management — services designed around Saudi hospitality and family-centred living.")} />
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{tr(RE_SERVICES).map((s) => <li key={s.title}><Icon name={s.icon} className="size-7 text-kgm-gold-muted" /><h3 className="mt-4 text-xl">{s.title}</h3><p className="mt-2 text-muted">{s.text}</p></li>)}</ul></section>
      <section className="border-y border-line bg-white"><div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><div><h2 className="h-section font-editorial font-medium">{t("More Than a Marketplace")}</h2><p className="mt-4 text-lg text-muted">{t("KGM Real Estate combines brokerage, advisory, investment intelligence and property management under one accountable partner.")}</p></div>
        <dl className="border-t border-line">{tr(RE_VALUES).map((v) => <div key={v.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[15rem_1fr]"><dt className="font-display text-lg font-semibold">{v.title}</dt><dd className="text-muted">{v.text}</dd></div>)}</dl></div></section>
      <section id="sell" className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white"><HijaziRawashinLattice /><div className="wrap section"><SectionHead dark editorial title={t("Sell or Lease Your Property with KGM")} intro={t("Professional valuation, premium marketing, qualified buyer matching and negotiation — handled by a team that treats your asset like its own.")} action={<ListPropertyDrawer types={types.map((x) => x.label)} cities={cities.map((c) => c.name)} />} />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{tr(RE_SELL).map((s) => <li key={s.title} className="border-t border-white/20 pt-5"><h3 className="text-lg">{s.title}</h3><p className="mt-2 text-slate-300">{s.text}</p></li>)}</ul></div></section>
      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><div><h2 className="h-section font-editorial font-medium">{t("Real Estate Questions")}</h2><LocaleLink href="/real-estate/insights" className="link mt-5 inline-block">{t("Read KGM Insights")}</LocaleLink></div><FaqAccordion items={tr(FAQ_REALESTATE)} /></section>
    </AlAqarProvider>
  );
}
