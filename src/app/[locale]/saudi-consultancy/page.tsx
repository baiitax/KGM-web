import Image from "next/image";
import { LuDownload } from "react-icons/lu";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { SaudiValuesCalligraphy } from "@/components/saudi/SaudiValuesCalligraphy";
import { CeoBriefingCard } from "@/components/saudi/CeoBriefingCard";
import { GulfProtocolCards } from "@/components/saudi/GulfProtocolCards";
import { InvestorJourneyStepper } from "@/components/saudi/InvestorJourneyStepper";
import { SixPillarsGrid } from "@/components/saudi/SixPillarsGrid";
import { SaudiEntryChecklist } from "@/components/saudi/SaudiEntryChecklist";
import { KpiStrip } from "@/components/shared/AnimatedMetric";
import { Icon } from "@/components/shared/Icon";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { CtaBand, PageHero, SectionHead } from "@/components/shared/Section";
import { CEO, COMPANY, OFFICES } from "@/data/company";
import { FAQ_SAUDI } from "@/data/projects-and-news";
import { CEO_BRIEFING, GULF_ETIQUETTE, SAUDI_CHECKLIST, SAUDI_DRIVERS, SAUDI_JOURNEY, SAUDI_PILLARS, SAUDI_VALUES } from "@/data/saudi-and-realestate";
import { LocaleLink } from "@/i18n/client";
import { getI18n, type PageProps } from "@/i18n/server";
import { wa } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

const INTRO = "End-to-end business setup, licensing, government relations and consultancy for investors entering the Kingdom — delivered from our Makkah office with deep respect for Saudi culture and regulation.";
const GALLERY = [["hero", "Makkah — Our Home Base"], ["formation", "Company Formation & Licensing"], ["government", "Government Relations & Compliance"], ["advisory", "Business Advisory & Consultancy"], ["trade", "Trade, Import & Export"], ["culture", "Hospitality — Gahwa & Dates"]];
export const generateMetadata = pageMeta("/saudi-consultancy", "Saudi Consultancy", INTRO, "/images/saudi/hero.jpg");

export default async function SaudiConsultancy({ params }: PageProps) {
  const { locale, t, tr } = await getI18n(params);
  const facts = [
    [t("MISA Registered"), t("Investment registration issued 16 August 2026")],
    [t("StartGate"), t("Powered by StartGate Business Services")], [t("Vision 2030"), t("Aligned with the Kingdom's national programme")],
  ];
  const makkah = tr(OFFICES.find((o) => o.id === "makkah")!);
  return (
    <>
      <PageHero saudi title={t("Saudi Consultancy Services")} intro={t(INTRO)} image="/images/saudi/hero.jpg" alt={t("Makkah at dusk, home of the KGM Saudi Desk")}
        badge={<p className="mb-5 text-kgm-gold"><span lang="ar" dir="rtl" className="block w-fit font-calligraphy text-4xl leading-normal">أهلاً وسهلاً</span>{locale !== "ar" && <span className="mt-1 block">{t("Ahlan wa Sahlan — Welcome to the Kingdom")}</span>}</p>}>
        <PartnerButton path="saudi">{t("Request a Consultation")}</PartnerButton>
        <a href={wa(t("Hello KGM Saudi Desk, I would like help setting up a company in Saudi Arabia."))} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t("WhatsApp Us")}</a>
      </PageHero>
      <section aria-label={t("Saudi desk at a glance")} className="border-b border-line bg-white"><dl className="wrap grid gap-x-8 gap-y-6 py-9 md:grid-cols-3">{facts.map(([a, b]) => <div key={a} className="border-s-2 border-kgm-gold ps-5"><dt className="font-display text-lg font-semibold">{a}</dt><dd className="text-muted">{b}</dd></div>)}</dl></section>
      <div className="wrap pt-12"><KpiStrip metrics={[{ value: 100, raw: locale === "en" ? "Up to 100%" : locale === "fr" ? "Jusqu'à 100 %" : "حتى 100%", label: t("Foreign ownership, eligible activities") }, { value: 24, raw: "24/7", label: t("Support Availability") }, { value: 300, suffix: "+", label: t("Registered Business Activities") }, { value: 2018, raw: { en: "Since 2018", fr: "Depuis 2018", ar: "منذ 2018" }[locale], label: t("Serving clients") }]} /></div>
      <section className="wrap section"><SectionHead editorial title={t("Business, The Saudi Way")} intro={t("In the Kingdom, business is built on trust before contracts. These values guide every engagement we undertake.")} /><SaudiValuesCalligraphy items={SAUDI_VALUES.map((v) => ({ ...v, title: t(v.title), text: t(v.text) }))} /></section>
      <section className="wrap pb-[clamp(4rem,8vw,7rem)]"><CeoBriefingCard briefing={tr(CEO_BRIEFING)} ceo={{ name: t(CEO.name), title: t(CEO.title), image: CEO.image }} /></section>
      <section id="checklist" className="border-t border-line bg-sa-sand-tint"><div className="wrap section"><SectionHead editorial title={t(SAUDI_CHECKLIST.title)} intro={t(SAUDI_CHECKLIST.intro)} action={<a href={`/downloads/saudi-entry-checklist-${locale}.pdf`} download className="btn btn-primary"><LuDownload aria-hidden="true" className="size-5" />{t("Download the checklist (PDF)")}</a>} /><SaudiEntryChecklist groups={tr(SAUDI_CHECKLIST.groups)} /></div></section>
      <section id="pillars" className="border-y border-line bg-white"><div className="wrap section"><SectionHead editorial title={t("Complete Consultancy for the Kingdom")} intro={t("Six pillars of service cover the full investor journey — from first consultation to long-term operation.")} /><SixPillarsGrid pillars={tr(SAUDI_PILLARS)} /></div></section>
      <section id="journey" className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white"><HijaziRawashinLattice /><div className="wrap section"><SectionHead dark editorial title={t("From First Meeting to First Day of Business")} intro={t("A clear six-step journey, with your consultant beside you at every stage.")} /><InvestorJourneyStepper steps={tr(SAUDI_JOURNEY)} /></div></section>
      <section className="wrap section"><SectionHead editorial title={t("Why Saudi Arabia")} intro={t("The Kingdom is the fastest-transforming economy in the region — and KGM is positioned to guide you through it.")} />
        <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{tr(SAUDI_DRIVERS).map((d) => <li key={d.title} className="border-t border-line pt-6"><Icon name={d.icon} className="size-7 text-kgm-gold-muted" /><h3 className="mt-4 text-xl">{d.title}</h3><p className="mt-2 text-muted">{d.text}</p></li>)}</ul></section>
      <section className="wrap section"><SectionHead editorial title={t("Explore Our Work Across the Kingdom")} intro={t("From the holy city of Makkah to the business districts, our team supports every step of your journey.")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{GALLERY.map(([img, cap]) => <li key={img}><figure><div className="relative aspect-[4/3] overflow-hidden rounded-panel"><Image src={`/images/saudi/${img}.jpg`} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" className="object-cover" /></div><figcaption className="mt-3 font-medium">{t(cap)}</figcaption></figure></li>)}</ul></section>
      <section id="protocol" className="border-y border-line bg-sa-sand-tint"><div className="wrap section"><SectionHead editorial title={t("Doing Business the Gulf Way")} intro={t("Protocol, timing and hospitality matter in the Kingdom. We help you get every detail right.")} /><GulfProtocolCards items={tr(GULF_ETIQUETTE)} /></div></section>
      <section className="wrap section grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><div><h2 className="h-section font-editorial font-medium">{t("Questions on Saudi Entry")}</h2><p className="mt-4 text-lg text-muted">{t("Straight answers to what investors ask us most.")}</p></div><FaqAccordion items={tr(FAQ_SAUDI)} /></section>
      <CtaBand title={t("Start with a conversation")} text={t("Tell us your activity and timeline. A consultant will map the licences you need.")}><PartnerButton path="saudi">{t("Request a Consultation")}</PartnerButton><LocaleLink href="/real-estate" className="btn btn-ghost">{t("Explore Real Estate")}</LocaleLink></CtaBand>
      <div className="print-only">
        <p style={{ fontSize: "18pt", fontWeight: 700, color: "#064e3b" }}>{t("Saudi market entry: executive summary")}</p>
        <p>{COMPANY.legalName} · MISA 24926271382 · {COMPANY.rc}</p>
        <section><h2>{t("CEO Briefing")}</h2>{tr(CEO_BRIEFING.chapters).map((c) => <p key={c.title}><strong>{c.title}.</strong> {c.text}</p>)}</section>
        <section><h2>{t("Complete Consultancy for the Kingdom")}</h2>{tr(SAUDI_PILLARS).map((p) => <p key={p.title}><strong>{p.title}:</strong> {p.items.join("; ")}</p>)}</section>
        <section><h2>{t("From First Meeting to First Day of Business")}</h2><ol>{tr(SAUDI_JOURNEY).map((s, i) => <li key={s.title}>{i + 1}. <strong>{s.title}</strong>: {s.text}</li>)}</ol></section>
        <section><h2>{t("Contact")}</h2><p>{makkah.address} <span dir="ltr">{makkah.phone}</span> · {COMPANY.email}</p></section>
      </div>
    </>
  );
}
