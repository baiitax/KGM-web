import { CertificateViewer } from "@/components/shared/CertificateViewer";
import { CorporateDossier } from "@/components/shared/CorporateDossier";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Icon } from "@/components/shared/Icon";
import { PrintButton } from "@/components/shared/PrintButton";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { PageHero, SectionHead } from "@/components/shared/Section";
import { COMPANY, COMPLIANCE_NG, COMPLIANCE_SECTOR, MISA, OFFICES, POSITION_NOTE, type ComplianceRecord } from "@/data/company";
import { getI18n, type PageProps } from "@/i18n/server";
import { mapUrl } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

const INTRO = "Check KGM's registrations, licence numbers and office records in Nigeria and Saudi Arabia, then request certified copies for your tender.";
export const generateMetadata = pageMeta("/compliance", "Compliance & Regulatory Status", INTRO, "/images/hero/compliance-hero.jpg");

function Row({ c }: { c: ComplianceRecord }) {
  return (
    <li id={c.id} className="grid gap-x-8 gap-y-4 border-b border-line py-7 target:bg-kgm-emerald-tint lg:grid-cols-[2.5rem_1fr_1.2fr]">
      <Icon name={c.icon} className="size-7 text-kgm-emerald" />
      <div><h3 className="text-xl">{c.code}</h3><p className="font-medium">{c.name}</p><p className="mt-1 text-muted">{c.summary}</p></div>
      <dl className="grid content-start gap-x-8 gap-y-3 sm:grid-cols-2">{c.fields.map((f) => <div key={f.label}><dt className="text-sm text-muted">{f.label}</dt><dd className="num font-semibold">{f.value}</dd></div>)}</dl>
    </li>
  );
}

export default async function Compliance({ params }: PageProps) {
  const i18n = await getI18n(params);
  const { t, tr } = i18n;
  const misa = tr(MISA);
  const offices = tr(["abuja-registered", "kano"].map((id) => OFFICES.find((o) => o.id === id)!));
  return (
    <>
      <PageHero title={t("Compliance & Regulatory Status")} intro={t(INTRO)} image="/images/hero/compliance-hero.jpg">
        <a href="#request" className="btn btn-gold">{t("Request Certified Tender Dossier")}</a>
        <PrintButton label={t("Export Executive Company Profile")} />
      </PageHero>
      <section className="wrap section">
        <SectionHead title={t("Nigerian Certification")} intro={t("All federal registrations and statutory certifications maintained by KGM with Nigerian regulatory agencies.")} />
        <ul className="border-t border-line">{tr(COMPLIANCE_NG).map((c) => <Row key={c.id} c={c} />)}</ul>
        <p className="mt-6 text-muted">{t(POSITION_NOTE)}</p>
      </section>
      <section id="associations" className="border-y border-line bg-white"><div className="wrap section"><SectionHead title={t("Sector licences and associations")} /><ul className="border-t border-line">{tr(COMPLIANCE_SECTOR).map((c) => <Row key={c.id} c={c} />)}</ul></div></section>
      <section id="misa" className="on-dark relative isolate overflow-hidden bg-sa-onyx text-white">
        <HijaziRawashinLattice />
        <div className="wrap section grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-section font-editorial font-medium">{t("Saudi Registration")}</h2><p className="mt-4 text-lg text-slate-300">{misa.summary}</p>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-panel border border-white/10 bg-white/10 sm:grid-cols-2">{misa.fields.map((f) => <div key={f.label} className="bg-kgm-obsidian-raised px-5 py-4"><dt className="text-sm text-slate-300">{f.label}</dt><dd className="num font-semibold break-words">{f.value}</dd></div>)}</dl>
          </div>
          <CertificateViewer />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={t("Registered office and operational office")} intro={t("Two addresses, two purposes. Use the registered address for legal checks and the operational address for day-to-day business.")} />
        <div className="panel mb-20 overflow-x-auto">
          <table className="w-full min-w-[44rem]"><thead className="border-b border-line text-start"><tr><td className="w-44 px-6 py-5" />{offices.map((o) => <th key={o.id} scope="col" className="px-6 py-5 text-start align-top"><span className="block font-display text-lg font-semibold">{o.name}</span><span className="block font-medium text-kgm-emerald">{o.role}</span></th>)}</tr></thead>
            <tbody className="divide-y divide-line">
              {([[t("Address"), offices.map((o) => o.address)], [t("Use it for"), [t("CAC and NCC checks, tender forms, contracts and legal notices"), t("Site visits, meetings, deliveries and project delivery")]], [t("Opening hours"), offices.map((o) => o.hours)], [t("Phone"), offices.map((o) => o.phone)]] as [string, string[]][]).map(([k, v]) => <tr key={k} className="align-top"><th scope="row" className="px-6 py-4 text-start font-semibold">{k}</th>{v.map((x, i) => <td key={i} className="num px-6 py-4 text-muted"><bdi>{x}</bdi></td>)}</tr>)}
            </tbody></table>
        </div>
        <SectionHead title={t("Office schedule")} intro={t("KGM operates from Kano and keeps its registered corporate office in Abuja. Use the registered address for CAC and NCC checks.")} />
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[44rem]"><thead className="border-b border-line bg-canvas text-sm"><tr>{["Role", "Address", "Phone"].map((h) => <th key={h} scope="col" className="px-6 py-4 text-start font-semibold">{t(h)}</th>)}</tr></thead>
            <tbody className="divide-y divide-line">{tr(OFFICES).map((o) => <tr key={o.id} className="align-top"><th scope="row" className="w-72 px-6 py-5 text-start font-semibold">{o.role}<span className="block font-normal text-muted">{o.name}</span></th><td className="px-6 py-5">{o.address} <a href={mapUrl(o.mapQuery)} target="_blank" rel="noopener noreferrer" className="link text-sm">{t("Open in Maps")}</a></td><td className="num whitespace-nowrap px-6 py-5"><a dir="ltr" href={`tel:${o.tel}`} className="hover:underline">{o.phone}</a></td></tr>)}</tbody></table>
        </div>
        <p className="mt-4 text-sm text-muted">{t("Registry archive email on file")}: <span dir="ltr">{COMPANY.registryEmail}</span></p>
      </section>
      <section id="request" className="border-t border-line bg-white">
        <div className="wrap section grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div><h2 className="h-section">{t("Request Certified Tender Dossier")}</h2><p className="mt-4 text-lg text-muted">{t("Tell us the tender and the documents it calls for. We will prepare current certified copies.")}</p></div>
          <EnquiryForm type={t("Certified tender dossier request")} extras={[{ name: "reference_no", label: t("Tender reference") }, { name: "deadline", label: t("Submission deadline"), type: "date" }]} messageLabel={t("Documents required")} submitLabel={t("Request dossier")} />
        </div>
      </section>
      <CorporateDossier i18n={i18n} />
    </>
  );
}
