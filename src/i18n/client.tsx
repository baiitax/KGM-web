"use client";
import Link from "next/link";
import { createContext, useContext, useMemo, type ComponentProps } from "react";
import { makeT, type Locale, type T } from "./config";

const Ctx = createContext<{ locale: Locale; t: T }>({ locale: "en", t: makeT({}) });
export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Record<string, string>; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, t: makeT(dict) }), [locale, dict]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useI18n = () => useContext(Ctx);

/** Link that keeps the visitor in their current language. */
export function LocaleLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { locale } = useI18n();
  if (/^(https?:|mailto:|tel:)/.test(href)) return <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={rest.className}>{rest.children}</a>;
  return <Link href={href.startsWith("/") ? `/${locale}${href === "/" ? "" : href}` : href} {...rest} />;
}
