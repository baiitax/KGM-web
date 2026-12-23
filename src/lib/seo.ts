import type { Metadata } from "next";
import { COMPANY, OFFICES } from "@/data/company";
import { LOCALES, type Locale } from "@/i18n/config";
import { getI18n, type PageProps } from "@/i18n/server";

export const ROUTES = ["", "/about", "/services", "/services/business-activities", "/projects", "/compliance", "/saudi-consultancy", "/real-estate", "/real-estate/advisors", "/real-estate/insights", "/contact", "/legal/privacy", "/legal/terms"] as const;

/** Localised title, description, canonical, hreflang and OpenGraph for a route. */
export function pageMeta(path: (typeof ROUTES)[number], title: string, description: string, image = "/images/hero/boardroom.jpg") {
  return async ({ params }: PageProps): Promise<Metadata> => {
    const { locale, t } = await getI18n(params);
    const full = `${t(title)} | KGM`;
    const url = `/${locale}${path}`;
    return {
      title: full, description: t(description),
      alternates: { canonical: url, languages: { ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` } },
      openGraph: { type: "website", url, title: full, description: t(description), siteName: COMPANY.legalName, locale: { en: "en_NG", fr: "fr_FR", ar: "ar_SA" }[locale], images: [image] },
      twitter: { card: "summary_large_image" },
    };
  };
}

export function organizationJsonLd(locale: Locale) {
  const org = `${COMPANY.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": org, name: COMPANY.legalName, alternateName: "KGM", url: `${COMPANY.url}/${locale}`, logo: `${COMPANY.url}/images/logo.png`, email: COMPANY.email, foundingDate: "2018-11-06", founder: { "@type": "Person", name: "Lukman Suleiman Kura" }, identifier: COMPANY.rc,
        contactPoint: [{ "@type": "ContactPoint", telephone: "+2348022220247", areaServed: "NG" }, { "@type": "ContactPoint", telephone: "+966566630610", areaServed: "SA", availableLanguage: ["ar", "en", "fr"] }] },
      ...OFFICES.filter((o) => ["kano", "abuja-registered", "makkah"].includes(o.id)).map((o) => ({
        "@type": "LocalBusiness", "@id": `${COMPANY.url}/#${o.id}`, name: `KGM ${o.name}`, image: `${COMPANY.url}/images/hero/contact-hero.jpg`, parentOrganization: { "@id": org }, telephone: o.tel, url: `${COMPANY.url}/${locale}/contact`,
        address: { "@type": "PostalAddress", streetAddress: o.address, addressLocality: o.name.replace(/ \(.*/, ""), addressCountry: o.desk === "sa" ? "SA" : "NG" },
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: o.desk === "sa" ? ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: o.desk === "sa" ? "09:00" : "08:00", closes: "18:00" },
      })),
    ],
  };
}
