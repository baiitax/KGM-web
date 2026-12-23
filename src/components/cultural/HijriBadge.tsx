"use client";
import { useI18n } from "@/i18n/client";
import { useNow } from "./useNow";

const HIJRI = { en: "en-TN-u-ca-islamic-umalqura", fr: "fr-FR-u-ca-islamic-umalqura", ar: "ar-SA-u-ca-islamic-umalqura-nu-latn" };
const GREG = { en: "en-GB", fr: "fr-FR", ar: "ar-SA-u-ca-gregory-nu-latn" };

/** Umm al-Qura date beside the Gregorian date, both read in Makkah time. */
export function HijriBadge({ className = "" }: { className?: string }) {
  const { locale } = useI18n();
  const now = useNow();
  if (!now) return null;
  const f = (tag: string, month: "long" | "short") => new Intl.DateTimeFormat(tag, { day: "numeric", month, year: "numeric", timeZone: "Asia/Riyadh" }).format(now);
  return <span className={`tag whitespace-nowrap border border-kgm-gold/40 text-kgm-gold ${className}`}><span>{f(HIJRI[locale], "long")}</span><span aria-hidden="true" className="opacity-60">·</span><span className="text-slate-200">{f(GREG[locale], "short")}</span></span>;
}
