import type { Locale } from "@/i18n/config";
import { COMPANY } from "@/data/company";

const TAG: Record<Locale, string> = { en: "en-GB", fr: "fr-FR", ar: "ar-SA-u-ca-gregory-nu-latn" };
export const num = (n: number, l: Locale, digits = 0) => new Intl.NumberFormat(TAG[l], { maximumFractionDigits: digits }).format(n);
export const sar = (n: number, l: Locale) => (l === "ar" ? `${num(n, l)} ر.س` : l === "fr" ? `${num(n, l)} SAR` : `SAR ${num(n, l)}`);
export const date = (iso: string, l: Locale) => new Intl.DateTimeFormat(TAG[l], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
export const wa = (text: string) => `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`;
export const mail = (subject: string, body: string) => `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
