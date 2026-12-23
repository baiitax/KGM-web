"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LuExternalLink, LuMail, LuPhone } from "react-icons/lu";
import { COMPANY } from "@/data/company";
import { LocaleLink, useI18n } from "@/i18n/client";
import { LocaleSwitcher } from "./LocaleSwitcher";

export const isSaudiPath = (p: string) => /\/(saudi-consultancy|real-estate)/.test(p);

/** Is the desk open right now? days are 0 (Sun) to 6 (Sat). */
function deskOpen(tz: string, days: number[], from: number, to: number) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.find((p) => p.type === "weekday")!.value);
  const hour = Number(parts.find((p) => p.type === "hour")!.value);
  return days.includes(day) && hour >= from && hour < to;
}

function Desk({ name, phone, tel, hours, open }: { name: string; phone: string; tel: string; hours: string; open: boolean | null }) {
  const { t } = useI18n();
  return (
    <a href={`tel:${tel}`} className="flex items-center gap-2 whitespace-nowrap hover:text-white">
      <LuPhone aria-hidden="true" className="size-3.5 text-kgm-gold" />
      <span className="font-semibold text-white max-sm:sr-only">{name}</span>
      <span dir="ltr" className="num">{phone}</span>
      <span className="hidden text-slate-400 2xl:inline">{hours}</span>
      {open !== null && <span className={`hidden xl:inline ${open ? "text-emerald-300" : "text-slate-400"}`}>{open ? t("Open now") : t("Closed now")}</span>}
    </a>
  );
}

export function TopUtilityBar() {
  const { t, locale } = useI18n();
  const saudi = isSaudiPath(usePathname());
  const [live, setLive] = useState<{ ng: boolean; sa: boolean; hijri: string } | null>(null);
  useEffect(() => {
    const read = () => setLive({
      ng: deskOpen("Africa/Lagos", [1, 2, 3, 4, 5, 6], 8, 18), sa: deskOpen("Asia/Riyadh", [0, 1, 2, 3, 4], 9, 18),
      hijri: new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-ca-islamic-umalqura-nu-latn" : locale === "fr" ? "fr-FR-u-ca-islamic-umalqura" : "en-TN-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Riyadh" }).format(new Date()),
    });
    read();
    const id = setInterval(read, 60_000);
    return () => clearInterval(id);
  }, [locale]);
  const ng = <Desk key="ng" name={t("Nigeria")} phone={COMPANY.phoneNg} tel="+2348022220247" hours={t(COMPANY.hoursNg)} open={live?.ng ?? null} />;
  const sa = <Desk key="sa" name={t("Saudi Arabia")} phone={COMPANY.phoneSa} tel="+966566630610" hours={t(COMPANY.hoursSa)} open={live?.sa ?? null} />;
  return (
    <div className="on-dark bg-kgm-obsidian text-[0.8125rem] text-slate-300">
      <div className="wrap flex min-h-10 items-center justify-between gap-5">
        <div className="flex items-center gap-6"><div>{saudi ? sa : ng}</div><div className="hidden lg:block">{saudi ? ng : sa}</div>
          {saudi && live && <span className="tag hidden border border-kgm-gold/40 text-kgm-gold md:inline-flex">{live.hijri}</span>}
        </div>
        <div className="flex items-center gap-5">
          <a href={`mailto:${COMPANY.email}`} className={`hidden items-center gap-2 hover:text-white ${saudi ? "2xl:flex" : "xl:flex"}`}><LuMail aria-hidden="true" className="size-3.5 text-kgm-gold" />{COMPANY.email}</a>
          <LocaleLink href={COMPANY.portalUrl} className="hidden items-center gap-1.5 whitespace-nowrap hover:text-white md:flex">{t("Official Association Portal")}<LuExternalLink aria-hidden="true" className="flip size-3.5" /></LocaleLink>
          <LocaleSwitcher />
        </div>
      </div>
    </div>
  );
}
