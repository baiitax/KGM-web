import Image from "next/image";
import { LuArrowRight } from "react-icons/lu";
import { Icon } from "@/components/shared/Icon";
import { SectionHead } from "@/components/shared/Section";
import { VERTICALS } from "@/data/services-and-isic";
import { LocaleLink } from "@/i18n/client";
import type { i18nFor } from "@/i18n/server";

export function DualMarketGateway({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  const cards = [
    { href: "/saudi-consultancy", image: "/images/saudi/hero.jpg", ar: "أهلاً وسهلاً", title: t("Saudi Consultancy"), text: t("Business setup, licensing, PRO and consultancy services from our Makkah office — your gateway to the Kingdom."), cta: t("Explore Saudi Consultancy") },
    { href: "/real-estate", image: "/images/realestate/dev-villa.jpg", ar: "العقار", title: t("Al-Aqar Saudi Real Estate"), text: t("Luxury villas, coastal residences and investment communities across Riyadh, Jeddah and NEOM — curated by our Saudi desk."), cta: t("Explore Real Estate") },
  ];
  return (
    <section className="wrap section">
      <SectionHead title={t("Two markets, one accountable partner")} intro={t("Work with KGM across West Africa, or enter the Kingdom of Saudi Arabia through our Makkah desk.")} />
      <div className="grid gap-5 lg:grid-cols-2">
        {cards.map((c) => (
          <LocaleLink key={c.href} href={c.href} className="on-dark group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-panel p-7 text-white md:p-9">
            <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 50vw, 92vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 -z-10 bg-linear-to-t from-kgm-obsidian via-kgm-obsidian/70 to-kgm-obsidian/5" />
            <span lang="ar" dir="rtl" className="self-start font-arabic text-xl text-[#e3c88f]">{c.ar}</span>
            <h3 className="mt-1 font-editorial text-3xl font-medium">{c.title}</h3>
            <p className="mt-3 max-w-md text-slate-200">{c.text}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#e3c88f]">{c.cta}<LuArrowRight aria-hidden="true" className="flip size-4" /></span>
          </LocaleLink>
        ))}
      </div>
      <ul className="mt-5 grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {tr(VERTICALS).map((v) => (
          <li key={v.id} className="bg-white"><LocaleLink href={`/services#${v.id}`} className="flex h-full items-center gap-4 p-6 font-semibold hover:bg-kgm-emerald-tint hover:text-kgm-emerald"><Icon name={v.icon} className="size-6 shrink-0 text-kgm-emerald" />{v.short}</LocaleLink></li>
        ))}
      </ul>
    </section>
  );
}
