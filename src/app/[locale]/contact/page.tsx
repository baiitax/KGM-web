import { LuClock, LuMapPin, LuPhone } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { ContactIntake } from "@/components/shared/ContactIntake";
import { COMPANY, OFFICES } from "@/data/company";
import { CITIES } from "@/data/saudi-and-realestate";
import { getI18n, type PageProps } from "@/i18n/server";
import { mapUrl, wa } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
const INTRO = "Choose the desk you need, tell us the scope, and we will respond within 24 hours.";
export const generateMetadata = pageMeta("/contact", "Contact & Partnership", INTRO, "/images/hero/contact-hero.jpg");
export default async function Contact({ params }: PageProps) {
  const { t, tr } = await getI18n(params);
  const lines = [[t("Nigeria"), COMPANY.phoneNg, "+2348022220247", t(COMPANY.hoursNg)], [t("Saudi Arabia"), COMPANY.phoneSa, "+966566630610", t(COMPANY.hoursSa)]];
  return (
    <>
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="h-page">{t("Contact & Partnership")}</h1><p className="mt-5 text-lg text-muted">{t(INTRO)}</p>
          <div className="mt-8 space-y-6">
            {lines.map(([name, phone, tel, hours]) => <div key={tel}><p className="text-sm text-muted">{name}</p><a href={`tel:${tel}`} dir="ltr" className="num font-display text-xl font-semibold hover:text-kgm-emerald">{phone}</a><p className="text-sm text-muted">{hours}</p></div>)}
            <div><p className="text-sm text-muted">{t("Email")}</p><a href={`mailto:${COMPANY.email}`} className="link">{COMPANY.email}</a></div>
            <a href={wa(t("Hello KGM, I would like to discuss a partnership."))} target="_blank" rel="noopener noreferrer" className="btn btn-line"><FaWhatsapp aria-hidden="true" className="size-5 text-[#0b7a4b]" />{t("WhatsApp Us")}</a>
          </div>
        </div>
        <ContactIntake cities={tr(CITIES).map((c) => c.name)} />
      </div>
      <section className="border-t border-line bg-white"><div className="wrap section"><h2 className="h-section mb-10">{t("Our Offices")}</h2>
        <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
          {tr(OFFICES).map((o, i) => (
            <li key={o.id} className={`flex flex-col p-7 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${o.desk === "sa" ? "bg-kgm-gold-tint md:max-lg:col-span-2" : "bg-white"}`}>
              <h3 className="text-xl">{o.name}</h3><p className={`font-medium ${o.desk === "sa" ? "text-kgm-gold-ink" : "text-kgm-emerald"}`}>{o.role}</p>
              <address className="mb-6 mt-4 space-y-2.5 text-[0.9375rem] not-italic"><p className="flex gap-3"><LuMapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />{o.address}</p><p className="flex gap-3"><LuClock aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />{o.hours}</p><p className="flex gap-3"><LuPhone aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" /><span dir="ltr" className="num">{o.phone}</span></p></address>
              <div className="mt-auto flex flex-wrap gap-2"><a href={`tel:${o.tel}`} className="btn btn-line btn-sm">{t("Call")}</a><a href={wa(t("Hello KGM, I would like to contact the {name} office.", { name: o.name }))} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">WhatsApp</a><a href={mapUrl(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">{t("Open in Maps")}</a></div>
            </li>
          ))}
        </ul></div></section>
    </>
  );
}
