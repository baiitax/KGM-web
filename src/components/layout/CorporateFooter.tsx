import Image from "next/image";
import { COMPANY, OFFICES } from "@/data/company";
import { LocaleLink } from "@/i18n/client";
import type { i18nFor } from "@/i18n/server";
import { NewsletterForm } from "@/components/shared/EnquiryForm";

export function CorporateFooter({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  const cols: [string, [string, string][]][] = [
    [t("Company"), [["/about", t("About Us")], ["/projects", t("Projects")], ["/compliance", t("Compliance")], ["/contact", t("Contact")]]],
    [t("Services"), [["/services", t("Service Verticals")], ["/services#engagement", t("Engagement Models")], ["/services#industries", t("Industries")], ["/services/business-activities", t("ISIC Registry")]]],
    [t("Saudi Desk"), [["/saudi-consultancy", t("Saudi Consultancy")], ["/real-estate", t("Al-Aqar Saudi Real Estate")], ["/real-estate/advisors", t("Property Advisors")], ["/real-estate/insights", t("KGM Insights")]]],
    [t("Legal & Access"), [["/legal/privacy", t("Privacy Policy")], ["/legal/terms", t("Terms of Service")], [COMPANY.portalUrl, t("Official Association Portal")]]],
  ];
  const offices = tr(OFFICES.filter((o) => o.id === "kano" || o.id === "makkah"));
  return (
    <footer className="on-dark bg-kgm-obsidian text-slate-300">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.1fr_2fr] lg:gap-20">
        <div>
          <Image src="/images/logo.png" alt="KGM" width={172} height={95} className="h-12 w-auto brightness-0 invert" />
          <p className="mt-5 max-w-sm">{t("KGM is a leading multi-service conglomerate bridging the gap between national policy and effective grassroots execution.")}</p>
          <div className="mt-8 max-w-sm"><NewsletterForm /></div>
        </div>
        <div>
          <nav aria-label={t("Footer navigation")} className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {cols.map(([h, links]) => (
              <div key={h}><h2 className="text-[0.9375rem] text-white">{h}</h2><ul className="mt-3 text-[0.9375rem]">{links.map(([href, label]) => <li key={href}><LocaleLink href={href} className="inline-block py-1.5 hover:text-white hover:underline hover:underline-offset-4">{label}</LocaleLink></li>)}</ul></div>
            ))}
          </nav>
          <div className="mt-12 grid gap-px overflow-hidden rounded-panel border border-white/10 bg-white/10 sm:grid-cols-2">
            {offices.map((o) => (
              <address key={o.id} className="bg-kgm-obsidian-raised p-6 text-[0.9375rem] not-italic">
                <strong className="font-display text-white">{o.name}</strong><span className="block text-sm text-kgm-gold">{o.role}</span>
                <span className="mt-3 block">{o.address}</span><a href={`tel:${o.tel}`} dir="ltr" className="num mt-2 inline-block py-1 font-semibold text-white hover:underline">{o.phone}</a>
              </address>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
          <p><bdi dir="ltr">© 2026 Kurra Greenfield Merchants Ltd.</bdi></p>
          <ul aria-label={t("Registrations and licences")} className="flex flex-wrap gap-2">{["CAC: 1539036", "BPP", "SCUML", "NCC", "MISA"].map((b) => <li key={b} dir="ltr" className="tag border border-white/20 text-slate-200">{b}</li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
