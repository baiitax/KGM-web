"use client";
import { usePathname } from "next/navigation";
import { LuExternalLink, LuMail, LuPhone, LuSearch } from "react-icons/lu";
import { HijriBadge } from "@/components/cultural/HijriBadge";
import { useNow } from "@/components/cultural/useNow";
import { COMPANY } from "@/data/company";
import { LocaleLink, useI18n } from "@/i18n/client";
import { DESKS, deskState, isSaudiPath, type Corridor } from "@/lib/corridor";
import { openPalette } from "./CommandPalette";
import { LocaleSwitcher } from "./LocaleSwitcher";

function Desk({ corridor }: { corridor: Corridor }) {
  const { t } = useI18n();
  const now = useNow();
  const sa = corridor === "saudi";
  const s = now && deskState(corridor, now);
  const status = s && (s.open ? t("Open now") : t("Closed now"));
  return (
    <a href={sa ? "tel:+966566630610" : "tel:+2348022220247"} title={`${sa ? t(COMPANY.hoursSa) : t(COMPANY.hoursNg)}${status ? ` · ${status}` : ""}`} className="flex items-center gap-2 whitespace-nowrap hover:text-white">
      <span aria-hidden="true" className={`size-2 rounded-full ${s?.open ? "bg-emerald-400" : "border border-slate-400"}`} />
      <span className="font-semibold text-white max-sm:sr-only">{sa ? t("Makkah") : t("Kano")}</span>
      <span dir="ltr" className="num min-w-[4.6rem]">{s?.time ?? "--:--"} {DESKS[corridor].zone}</span>
      {status && <span className="sr-only">{status}</span>}
      <LuPhone aria-hidden="true" className="hidden size-3.5 sm:block text-kgm-gold" />
      <span dir="ltr" className="num">{sa ? COMPANY.phoneSa : COMPANY.phoneNg}</span>
    </a>
  );
}

export function TopUtilityBar() {
  const { t } = useI18n();
  const saudi = isSaudiPath(usePathname());
  return (
    <div className="on-dark bg-kgm-obsidian text-[0.8125rem] text-slate-300">
      <div className="mx-auto flex min-h-10 max-w-[100rem] items-center justify-between gap-3 px-[clamp(1.25rem,4vw,2.5rem)] xl:px-6">
        <div className="flex items-center gap-6">
          <Desk corridor={saudi ? "saudi" : "nigeria"} />
          <div className="hidden lg:block"><Desk corridor={saudi ? "nigeria" : "saudi"} /></div>
          <HijriBadge className="hidden xl:inline-flex" />
        </div>
        <div className="flex items-center gap-5">
          <a href={`mailto:${COMPANY.email}`} className="hidden items-center gap-2 hover:text-white 2xl:flex"><LuMail aria-hidden="true" className="size-3.5 text-kgm-gold" />{COMPANY.email}</a>
          <LocaleLink href={COMPANY.portalUrl} className="hidden items-center gap-1.5 whitespace-nowrap hover:text-white md:flex">{t("Official Association Portal")}<LuExternalLink aria-hidden="true" className="flip size-3.5" /></LocaleLink>
          <button type="button" onClick={openPalette} aria-label={t("Search")} aria-keyshortcuts="Control+K Meta+K" className="hidden min-h-8 items-center gap-1.5 hover:text-white lg:flex"><LuSearch aria-hidden="true" className="size-3.5" /><kbd dir="ltr" className="font-sans">Ctrl K</kbd></button>
          <LocaleSwitcher />
        </div>
      </div>
    </div>
  );
}
