import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans_Arabic, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CorporateFooter } from "@/components/layout/CorporateFooter";
import { MegaNavbar } from "@/components/layout/MegaNavbar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { TopUtilityBar } from "@/components/layout/TopUtilityBar";
import { WhatsAppConciergeWidget } from "@/components/layout/WhatsAppConcierge";
import { COMPANY } from "@/data/company";
import { VERTICALS } from "@/data/services-and-isic";
import { I18nProvider } from "@/i18n/client";
import { LOCALES, dirOf } from "@/i18n/config";
import { getI18n, type PageProps } from "@/i18n/server";
import uiAr from "@/i18n/ar.json";
import uiFr from "@/i18n/fr.json";
import { organizationJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--font-fraunces", preload: false });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-arabic", preload: false });

export const dynamicParams = true;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#0a1120" };
export const metadata: Metadata = { metadataBase: new URL(COMPANY.url), icons: { icon: "/icon.svg" } };

export default async function LocaleLayout({ children, params }: PageProps & { children: React.ReactNode }) {
  const i18n = await getI18n(params);
  const { locale, t, tr } = i18n;
  const entries = [
    { href: "/", label: t("Home") },
    { href: "/about", label: t("About") },
    { href: "/services", label: t("Services"), menu: { id: "services",
      items: [...tr(VERTICALS).map((v) => ({ href: `/services#${v.id}`, label: v.short, text: v.capabilities.slice(0, 2).join(" · "), icon: v.icon })), { href: "/services", label: t("All Services"), text: t("Verticals, process and engagement models"), icon: "workflow" }, { href: "/services/business-activities", label: t("300+ ISIC Registry"), text: t("Search every registered business activity"), icon: "library" }],
      feature: { href: "/contact?type=tender", label: t("Request a Proposal"), text: t("Tell us the scope. We respond within 24 hours.") } } },
    { href: "/projects", label: t("Projects") },
    { href: "/saudi-consultancy", label: t("Saudi Desk"), menu: { id: "saudi",
      items: [
        { href: "/saudi-consultancy", label: t("Saudi Consultancy"), text: t("Company setup, licensing and PRO services from Makkah"), icon: "landmark" },
        { href: "/real-estate", label: t("Al-Aqar Saudi Real Estate"), text: t("Property search, developments and yield calculator"), icon: "building" },
        { href: "/real-estate/advisors", label: t("Property Advisors"), text: t("Meet the Makkah and international team"), icon: "users" },
        { href: "/real-estate/insights", label: t("KGM Insights"), text: t("Briefs on the Saudi property market"), icon: "chart" },
      ],
      feature: { href: "/contact?type=saudi", label: t("Ahlan wa Sahlan"), text: t("Start your Saudi company setup with our Makkah desk.") } } },
    { href: "/compliance", label: t("Compliance") },
  ];
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${inter.variable} ${jakarta.variable} ${fraunces.variable} ${plex.variable}`}>
      <body>
        <I18nProvider locale={locale} dict={locale === "fr" ? uiFr : locale === "ar" ? uiAr : {}}>
          <MotionProvider>
            <a href="#main" className="btn btn-primary fixed start-4 top-3 z-50 -translate-y-24 focus:translate-y-0">{t("Skip to content")}</a>
            <header className="sticky -top-10 z-30"><TopUtilityBar /><MegaNavbar entries={entries} /></header>
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <CorporateFooter i18n={i18n} />
            <CommandPalette />
            <WhatsAppConciergeWidget />
          </MotionProvider>
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale)) }} />
      </body>
    </html>
  );
}
