import type { SearchEntry } from "@/components/layout/CommandPalette";
import { COMPLIANCE_NG, COMPLIANCE_SECTOR, MISA } from "@/data/company";
import { MILESTONES, PROJECTS } from "@/data/projects-and-news";
import { CITIES, DEVELOPMENTS, INSIGHTS, PROPERTIES, SAUDI_PILLARS } from "@/data/saudi-and-realestate";
import { ISIC_SECTORS, SPECIALIST_SERVICES, VERTICALS } from "@/data/services-and-isic";
import { LOCALES } from "@/i18n/config";
import { getI18n, type PageProps } from "@/i18n/server";

export const dynamic = "force-static";
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function GET(_: Request, { params }: PageProps) {
  const { t } = await getI18n(params);
  const pages: [string, string][] = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Compliance", "/compliance"], ["Saudi Consultancy", "/saudi-consultancy"], ["Al-Aqar Saudi Real Estate", "/real-estate"], ["Contact", "/contact"]];
  const en = (s: string) => s; // English terms stay searchable in every language
  const out: SearchEntry[] = [
    ...pages.map(([l, h]) => ({ g: t("Pages"), t: t(l), h, k: en(l) })),
    ...VERTICALS.map((v) => ({ g: t("Services"), t: t(v.title), h: `/services#${v.id}`, k: `${v.title} ${v.capabilities.join(" ")}` })),
    ...SPECIALIST_SERVICES.map((v) => ({ g: t("Services"), t: t(v.title), h: "/services#specialist", k: v.title })),
    ...[...COMPLIANCE_NG, ...COMPLIANCE_SECTOR, MISA].map((c) => ({ g: t("Registrations and licences"), t: `${c.code} · ${t(c.name)}`, d: c.fields.find((f) => /RC Number|TIN|Licence No|\(IR\)/.test(f.label))?.value, h: `/compliance#${c.id}`, k: `${c.name} RC ${c.fields.map((f) => f.value).join(" ")}` })),
    ...PROJECTS.map((p) => ({ g: t("Projects"), t: t(p.title), d: t(p.year), h: `/projects#${p.id}`, k: `${p.title} ${p.client} ${p.summary}` })),
    ...MILESTONES.map((m) => ({ g: t("Milestones"), t: t(m.title), d: m.year, h: "/#milestones", k: `${m.title} ${m.text}` })),
    ...SAUDI_PILLARS.map((p) => ({ g: t("Saudi Desk"), t: t(p.title), h: "/saudi-consultancy#pillars", k: `${p.title} ${p.items.join(" ")}` })),
    ...CITIES.map((c) => ({ g: t("Saudi cities"), t: t(c.name), h: "/real-estate#cities", k: c.name })),
    ...DEVELOPMENTS.map((d) => ({ g: t("Developments"), t: t(d.name), d: t(d.city), h: "/real-estate#developments", k: `${d.name} ${d.city} ${d.types}` })),
    ...PROPERTIES.map((p) => ({ g: t("Al-Aqar Saudi Real Estate"), t: t(p.title), d: t(p.district), h: "/real-estate#search", k: `${p.title} ${p.city} ${p.id}` })),
    ...INSIGHTS.map((i) => ({ g: t("KGM Insights"), t: t(i.title), h: `/real-estate/insights#${i.id}`, k: i.title })),
    ...ISIC_SECTORS.flatMap((s) => s.items.map((i) => ({ g: t("ISIC business activities"), t: t(i.label), d: i.code, h: `/services/business-activities?q=${i.code}`, k: `${i.label} ${s.title}` }))),
  ];
  return Response.json(out);
}
