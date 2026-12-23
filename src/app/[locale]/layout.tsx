import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CorporateFooter } from "@/components/layout/CorporateFooter";
import { CorridorScope } from "@/components/layout/CorridorScope";
import { MegaNavbar, type NavEntry } from "@/components/layout/MegaNavbar";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { TopUtilityBar } from "@/components/layout/TopUtilityBar";
import { ExecutiveReceptionDrawer } from "@/components/shared/ExecutiveReceptionDrawer";
import { WhatsAppConciergeWidget } from "@/components/shared/WhatsAppConcierge";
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

const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", preload: false });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

export const dynamicParams = true;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#09111e" };
export const metadata: Metadata = { metadataBase: new URL(COMPANY.url), icons: { icon: "/icon.svg" } };

export default async function LocaleLayout({ children, params }: PageProps & { children: React.ReactNode }) {
  const i18n = await getI18n(params);
  const { locale, t, tr } = i18n;
  const entries: NavEntry[] = [
    { href: "/", label: t("Home") },
    { href: "/about", label: t("About") },
    { href: "/services", label: t("Services"), menu: { id: "services",
      items: [
        ...tr(VERTICALS).map((v) => ({ href: `/services#${v.id}`, label: v.short, text: v.capabilities.slice(0, 2).join(" · "), icon: v.icon })),
        { href: "/services#data-centers", label: t("IT Infrastructure & Data Centers"), text: t("Network design, hosting and backbone connectivity"), icon: "server" },
        { href: "/services#revenue-systems", label: t("Revenue Collection Systems"), text: t("JTB Sticker, KIRS/OPAY and market collections"), icon: "receipt" },
        { href: "/services", label: t("All Services"), text: t("Verticals, process and engagement models"), icon: "workflow" },
      ],
      feature: { href: "/services/business-activities", label: t("300+ Registered ISIC Vault"), text: t("Search every registered business activity") } } },
    { href: "/projects", label: t("Projects") },
    { href: "/saudi-consultancy", label: t("Saudi Desk"), menu: { id: "saudi",
      columns: [
        { title: t("Saudi Consultancy — Makkah"), text: t("Company setup, licensing and PRO services from Makkah"), href: "/saudi-consultancy", icon: "landmark", links: [
          ["/saudi-consultancy#pillars", t("Six service pillars")], ["/saudi-consultancy#journey", t("The six-step journey")], ["/saudi-consultancy#checklist", t("Saudi Entry Checklist")], ["/saudi-consultancy#protocol", t("Gulf business protocol")]] },
        { title: t("Al-Aqar Saudi Real Estate"), text: t("Property search, developments and yield simulator"), href: "/real-estate", icon: "building", links: [
          ["/real-estate#search", t("Properties")], ["/real-estate#developments", t("Developments")], ["/real-estate#calculator", t("Yield Simulator")], ["/real-estate/advisors", t("Property Advisors")], ["/real-estate/insights", t("KGM Insights")]] },
      ] } },
    { href: "/compliance", label: t("Compliance") },
  ];
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${inter.variable} ${jakarta.variable} ${fraunces.variable} ${plex.variable} ${amiri.variable} ${jetbrains.variable}`}>
      <body>
        <I18nProvider locale={locale} dict={locale === "fr" ? uiFr : locale === "ar" ? uiAr : {}}>
          <MotionProvider>
            <CorridorScope>
              <a href="#main" className="btn btn-primary fixed start-4 top-3 z-50 -translate-y-24 focus:translate-y-0">{t("Skip to content")}</a>
              <header className="sticky -top-10 z-30"><TopUtilityBar /><MegaNavbar entries={entries} /></header>
              <main id="main" tabIndex={-1} className="outline-none">{children}</main>
              <CorporateFooter i18n={i18n} />
              <CommandPalette />
              <ExecutiveReceptionDrawer />
              <WhatsAppConciergeWidget />
            </CorridorScope>
          </MotionProvider>
        </I18nProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale)) }} />
      </body>
    </html>
  );
}
