import "server-only";
import fr from "./content/fr.json";
import ar from "./content/ar.json";
import { notFound } from "next/navigation";
import { isLocale, makeT, type Locale, type T } from "./config";

const DICTS: Record<Locale, Record<string, string>> = { en: {}, fr, ar };
const SKIP = new Set(["id", "icon", "image", "match", "url", "tel", "logo"]);

function deep(v: unknown, t: T): unknown {
  if (typeof v === "string") return t(v);
  if (Array.isArray(v)) return v.map((x) => deep(x, t));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SKIP.has(k) ? x : deep(x, t)]));
  return v;
}

export interface PageProps { params: Promise<{ locale: string }> }

export function i18nFor(locale: Locale) {
  const t = makeT(DICTS[locale]);
  return { locale, t, tr: <V,>(value: V): V => deep(value, t) as V };
}
export async function getI18n(params: PageProps["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return i18nFor(locale);
}
