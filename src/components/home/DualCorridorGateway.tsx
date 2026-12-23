import Image from "next/image";
import { LuArrowRight } from "react-icons/lu";
import { ArewaGeometricGrid } from "@/components/cultural/ArewaGeometricGrid";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { Icon } from "@/components/shared/Icon";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { SectionHead } from "@/components/shared/Section";
import { COMPANY } from "@/data/company";
import { VERTICALS } from "@/data/services-and-isic";
import { LocaleLink } from "@/i18n/client";
import type { i18nFor } from "@/i18n/server";

export function DualCorridorGateway({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  const saudi = [
    { href: "/saudi-consultancy", image: "/images/saudi/hero.jpg", title: t("Saudi Consultancy"), text: t("Business setup, licensing, PRO and consultancy services from our Makkah office — your gateway to the Kingdom.") },
    { href: "/real-estate", image: "/images/realestate/dev-villa.jpg", title: t("Al-Aqar Saudi Real Estate"), text: t("Luxury villas, coastal residences and investment communities across Riyadh, Jeddah and NEOM — curated by our Saudi desk.") },
  ];
  return (
    <section className="wrap section">
      <SectionHead title={t("Two markets, one accountable partner")} intro={t("Work with KGM across West Africa, or enter the Kingdom of Saudi Arabia through our Makkah desk.")} />
      <div className="grid overflow-hidden rounded-panel lg:grid-cols-2">
        <div className="on-dark relative isolate flex flex-col bg-kgm-obsidian p-7 text-white md:p-10">
          <ArewaGeometricGrid opacity={0.05} />
          <p className="text-kgm-gold">{t("Kano · Abuja · Maiduguri")}</p>
          <h3 className="mt-1 text-3xl">{t("Nigeria and ECOWAS")}</h3>
          <p className="mt-3 max-w-md text-slate-300">{t("Procurement-ready delivery for government, enterprise and development partners.")}</p>
          <ul className="mt-7 border-t border-white/12">{tr(VERTICALS).map((v) => <li key={v.id}><LocaleLink href={`/services#${v.id}`} className="group flex min-h-16 items-center gap-4 border-b border-white/12 py-3 font-semibold hover:text-kgm-gold"><Icon name={v.icon} className="size-6 shrink-0 text-kgm-gold" /><span className="flex-1">{v.short}</span><LuArrowRight aria-hidden="true" className="flip size-4 opacity-60" /></LocaleLink></li>)}</ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8"><PartnerButton path="tender">{t("Start a tender enquiry")}</PartnerButton><span className="num text-sm text-slate-300">{t(COMPANY.hoursNg)}</span></div>
        </div>
        <div data-corridor="saudi" className="relative isolate flex flex-col border border-line p-7 md:p-10 lg:border-s-0">
          <HijaziRawashinLattice className="text-kgm-gold-muted" />
          <p lang="ar" dir="rtl" className="self-start font-calligraphy text-2xl leading-normal text-kgm-gold-ink">أهلاً وسهلاً</p>
          <h3 className="mt-1 font-editorial text-3xl font-medium">{t("Kingdom of Saudi Arabia")}</h3>
          <p className="mt-3 max-w-md text-muted">{t("Company setup and property advice from a MISA-registered desk in Makkah.")}</p>
          <ul className="mt-7 space-y-5">{saudi.map((c) => (
            <li key={c.href}><LocaleLink href={c.href} className="group grid grid-cols-[7rem_1fr] items-center gap-5 sm:grid-cols-[11rem_1fr]">
              <span className="relative aspect-[4/3] overflow-hidden rounded-control"><Image src={c.image} alt="" fill sizes="11rem" className="object-cover" /></span>
              <span><span className="flex items-center gap-2 font-editorial text-xl font-medium group-hover:text-kgm-gold-ink">{c.title}<LuArrowRight aria-hidden="true" className="flip size-4 shrink-0" /></span><span className="mt-1 block text-[0.9375rem] text-muted">{c.text}</span></span>
            </LocaleLink></li>
          ))}</ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8"><PartnerButton path="saudi" className="btn btn-primary">{t("Book a Makkah session")}</PartnerButton><span className="num text-sm text-muted">{t(COMPANY.hoursSa)}</span></div>
        </div>
      </div>
    </section>
  );
}
