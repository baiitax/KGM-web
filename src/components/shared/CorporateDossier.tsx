import { CEO, COMPANY, COMPANY_METRICS, COMPLIANCE_NG, COMPLIANCE_SECTOR, CTO, ECOSYSTEM, MISA, OFFICES, POSITION_NOTE } from "@/data/company";
import { PROJECTS } from "@/data/projects-and-news";
import { ADVISORS } from "@/data/saudi-and-realestate";
import { VERTICALS } from "@/data/services-and-isic";
import type { i18nFor } from "@/i18n/server";

/** Print-only executive summary. Shown by @media print; hidden on screen. */
export function CorporateDossier({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  const metrics = tr(Object.values(COMPANY_METRICS)) as { value: number; prefix?: string; suffix?: string; raw?: string; label: string }[];
  return (
    <div className="print-only">
      <p style={{ fontSize: "18pt", fontWeight: 700, color: "#064e3b" }}>{COMPANY.legalName}</p>
      <p>{t(COMPANY.tagline)} · {COMPANY.rc} · {t("Incorporated")} {t(COMPANY.incorporated)}</p>
      <section><h2>{t("Corporate profile")}</h2><p>{t(COMPANY.positioning)}</p></section>
      <section><h2>{t("Key figures")}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2mm 6mm" }}>
          {metrics.map((m) => <div key={m.label}><strong dir="ltr">{m.raw ?? `${m.prefix ?? ""}${m.value}${m.suffix ?? ""}`}</strong> {m.label}</div>)}
        </div>
      </section>
      <section><h2>{t("Registrations and licences")}</h2>
        <table style={{ width: "100%" }}><tbody>
          {tr([...COMPLIANCE_NG, ...COMPLIANCE_SECTOR, { ...MISA, fields: MISA.fields.filter((f) => /Number \(IR\)|Issue|Update|Status/.test(f.label)) }]).map((c) => (
            <tr key={c.id} style={{ borderBottom: "0.5pt solid #cbd5e1", verticalAlign: "top" }}><td style={{ paddingInlineEnd: "4mm" }}><strong>{c.code}</strong></td><td style={{ paddingInlineEnd: "4mm" }}>{c.name}</td><td>{c.fields.map((f) => `${f.label}: ${f.value}`).join(" · ")}</td></tr>
          ))}
        </tbody></table>
      </section>
      <section><h2>{t("Leadership")}</h2><p><strong>{t(CEO.name)}</strong>, {t(CEO.title)}. {t(CEO.background)}</p>
        <p><em>{t(CEO.quote)}</em></p>
        <p><strong>{t(CTO.name)}</strong>, {t(CTO.title)}.</p>
        <p>{tr(ADVISORS).map((a) => `${a.name} (${a.role})`).join(" · ")}</p></section>
      <section><h2>{t("Core service verticals")}</h2><ul>{tr(VERTICALS).map((v) => <li key={v.id}><strong>{v.title}</strong>: {v.capabilities.join(", ")}</li>)}</ul></section>
      <section><h2>{t("Project track record")}</h2>
        <table style={{ width: "100%" }}><tbody>{tr(PROJECTS).map((p) => <tr key={p.id} style={{ borderBottom: "0.5pt solid #e2e8f0" }}><td style={{ paddingInlineEnd: "4mm", whiteSpace: "nowrap" }}>{p.year}</td><td style={{ paddingInlineEnd: "4mm" }}>{p.title}</td><td>{p.client}</td></tr>)}</tbody></table>
      </section>
      <section><h2>{t("Strategic Network")}</h2><p>{tr(ECOSYSTEM).map((e) => e.name).join(" · ")}</p></section>
      <section><h2>{t("Our Offices")}</h2>{tr(OFFICES).map((o) => <p key={o.id}><strong>{o.name}, {o.role}:</strong> {o.address} <span dir="ltr">{o.phone}</span></p>)}<p>{COMPANY.email}</p></section>
      <p style={{ marginTop: "6mm", color: "#475569" }}>{t(POSITION_NOTE)}</p>
    </div>
  );
}
