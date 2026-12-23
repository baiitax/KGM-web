"use client";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/client";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/i18n/config";

export function LocaleSwitcher() {
  const { locale, t } = useI18n();
  const path = usePathname();
  // Full navigation: <html lang/dir> and the font stack change with the locale.
  const go = (l: Locale) => {
    document.cookie = `NEXT_LOCALE=${l};path=/;max-age=31536000;samesite=lax`;
    window.location.assign(path.replace(/^\/(en|fr|ar)(?=\/|$)/, `/${l}`) + window.location.hash);
  };
  return (
    <div role="group" aria-label={t("Language")} className="flex items-center">
      {LOCALES.map((l) => (
        <button key={l} type="button" lang={l} onClick={() => l !== locale && go(l)} aria-label={LOCALE_NAMES[l]} aria-pressed={l === locale}
          className={`min-h-8 min-w-8 px-1.5 font-semibold uppercase ${l === locale ? "text-kgm-gold" : "text-slate-300 hover:text-white"}`}>{l}</button>
      ))}
    </div>
  );
}
