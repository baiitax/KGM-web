export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_NAMES: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export type Vars = Record<string, string | number>;
export type T = (text: string, vars?: Vars) => string;
/** English source text is the key. Missing keys fall back to English; `npm run i18n:check` fails on gaps. */
export const makeT = (dict: Record<string, string>): T => (text, vars) => {
  const out = dict[text] ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? "")) : out;
};
