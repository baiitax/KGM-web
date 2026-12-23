import Image from "next/image";
import { LuBadgeCheck } from "react-icons/lu";
import { AnimatedKpiCounter } from "@/components/shared/AnimatedKpiCounter";
import { COMPANY, COMPANY_METRICS as M } from "@/data/company";
import { LocaleLink } from "@/i18n/client";
import type { T } from "@/i18n/config";

export function HeroPowerhouse({ t }: { t: T }) {
  const kpis = [[M.projects, t("Projects Delivered")], [M.states, t("States & FCT Covered")], [M.satisfaction, t("Client Satisfaction")], [M.transactions, t("Daily Transactions")]] as const;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white">
      <div className="grid-lines absolute inset-0 -z-10" />
      <div className="wrap grid items-center gap-12 pb-16 pt-12 md:pt-16 lg:min-h-[min(44rem,calc(100dvh-7rem))] lg:grid-cols-[1.12fr_1fr] lg:gap-16">
        <div>
          <LocaleLink href="/compliance" className="tag border border-kgm-gold/45 px-3 py-1.5 text-kgm-gold hover:bg-white/5"><LuBadgeCheck aria-hidden="true" className="size-4" />{t("CAC RC 1539036 and Saudi MISA registered")}</LocaleLink>
          <p className="mt-8 font-display text-lg font-semibold text-slate-200">{t(COMPANY.tagline)}</p>
          <h1 className="mt-3 text-[clamp(2.25rem,1.3rem+3.6vw,4rem)] leading-[1.06] rtl:leading-[1.3]">{t(COMPANY.headline)}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">{t(COMPANY.positioning)}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <LocaleLink href="/services" className="btn btn-gold">{t("Explore Our Ecosystem")}</LocaleLink>
            <LocaleLink href="/contact" className="btn btn-ghost">{t("Partner With Us")}</LocaleLink>
          </div>
        </div>
        <div className="relative pb-24 sm:pb-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-panel border border-white/10"><Image src="/images/hero/boardroom.jpg" alt={t("Business team in a boardroom session")} fill preload sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" /></div>
          <dl className="absolute inset-x-4 bottom-0 grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-[#2c364a] bg-[#2c364a] sm:inset-x-8">
            {kpis.map(([m, label]) => <div key={label} className="flex flex-col-reverse justify-end bg-kgm-obsidian-raised px-5 py-4"><dt className="text-sm text-slate-300">{label}</dt><dd className="font-display text-2xl font-semibold text-white sm:text-3xl"><AnimatedKpiCounter metric={m} /></dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
