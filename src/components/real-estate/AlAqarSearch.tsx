"use client";
import Image from "next/image";
import { useState } from "react";
import { LuCalculator, LuCheck } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { Modal } from "@/components/shared/Modal";
import { Tabs } from "@/components/shared/Tabs";
import type { Property } from "@/data/saudi-and-realestate";
import { useI18n } from "@/i18n/client";
import { sar, wa } from "@/lib/format";
import { NO_FILTERS, useAlAqar, type Filters } from "./AlAqarProvider";
import { PropertyCompareDrawer } from "./PropertyCompareDrawer";
import { PropertyCard, PropertyFacts } from "./PropertyCard";

type Opt = { id: string; label: string };
type Dict = Record<string, string>;
export interface SearchLabels { cities: { id: string; name: string; match: string[] }[]; types: Opt[]; life: Opt[]; budgets: number[]; cityNames: Dict; status: Dict; amenities: Dict }

const LIFE: Record<string, (p: Property) => boolean> = {
  majlis: (p) => p.amenities.includes("majlis"), garden: (p) => p.amenities.includes("garden"), family: (p) => p.type === "villa" && p.amenities.includes("security"),
  holy: (p) => p.city === "makkah" || p.city === "madinah", executive: (p) => p.purpose === "rent" && p.amenities.includes("smart"),
};
function matches(p: Property, f: Filters, cities: SearchLabels["cities"]) {
  if (f.mode === "buy" && p.perYear) return false;
  if (f.mode === "rent" && !p.perYear) return false;
  if (f.mode === "invest" && !(p.purpose === "invest" || p.grossYield)) return false;
  if (f.mode === "commercial" && p.type !== "office" && p.type !== "land") return false;
  if (f.city === "diriyah") { if (p.id !== "KGM-RYD-000125") return false; } else if (f.city && !cities.find((c) => c.id === f.city)?.match.includes(p.city)) return false;
  if (f.type && p.type !== f.type) return false;
  if (f.max && p.price > f.max) return false;
  return f.life.every((l) => LIFE[l](p));
}

export function AlAqarSearch({ properties, labels }: { properties: Property[]; labels: SearchLabels }) {
  const { t, locale } = useI18n();
  const { filters: f, setFilters, analyse, compare } = useAlAqar();
  const [detail, setDetail] = useState<Property | null>(null);
  const [all, setAll] = useState(false);
  const set = (patch: Partial<Filters>) => { setFilters({ ...f, ...patch }); setAll(true); };
  const found = properties.filter((p) => matches(p, f, labels.cities));
  const filtered = JSON.stringify(f) !== JSON.stringify(NO_FILTERS);
  const shown = all || filtered ? found : found.slice(0, 6);
  const select = (key: "city" | "type", label: string, any: string, opts: Opt[]) => (
    <div><label htmlFor={`re-${key}`} className="mb-1.5 block text-sm font-semibold">{label}</label><select id={`re-${key}`} value={f[key]} onChange={(e) => set({ [key]: e.target.value })} className="field"><option value="">{any}</option>{opts.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></div>
  );
  return (
    <div>
      <div className="panel p-5 md:p-7">
        <Tabs idBase="re" label={t("Transaction")} value={f.mode} onChange={(m) => set({ mode: m as Filters["mode"] })} items={[["all", t("All")], ["buy", t("Buy")], ["rent", t("Rent")], ["invest", t("Invest")], ["commercial", t("Commercial")]].map(([id, label]) => ({ id, label }))} />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {select("city", t("Location"), t("All Cities"), labels.cities.map((c) => ({ id: c.id, label: c.name })))}
          {select("type", t("Property Type"), t("Any"), labels.types)}
          <div><label htmlFor="re-max" className="mb-1.5 block text-sm font-semibold">{t("Max Budget (SAR)")}</label><select id="re-max" value={f.max} onChange={(e) => set({ max: Number(e.target.value) })} className="field num"><option value={0}>{t("Any")}</option>{labels.budgets.map((b) => <option key={b} value={b}>{sar(b, locale)}</option>)}</select></div>
        </div>
        <div role="group" aria-label={t("Lifestyle")} className="mt-5 flex flex-wrap gap-2">
          {labels.life.map((l) => { const on = f.life.includes(l.id); return <button key={l.id} type="button" aria-pressed={on} onClick={() => set({ life: on ? f.life.filter((x) => x !== l.id) : [...f.life, l.id] })} className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium ${on ? "border-kgm-emerald bg-kgm-emerald text-white" : "border-slate-300 hover:border-ink"}`}>{on && <LuCheck aria-hidden="true" className="size-4" />}{l.label}</button>; })}
        </div>
      </div>
      <div id="re-panel" role="tabpanel" aria-labelledby={`re-tab-${f.mode}`}>
        <div className="mb-5 mt-8 flex min-h-8 items-center justify-between"><p role="status" className="num font-semibold">{t("{n} properties", { n: found.length })}</p>{filtered && <button type="button" onClick={() => setFilters(NO_FILTERS)} className="link text-sm">{t("Clear filters")}</button>}</div>
        {!found.length && <div className="panel p-10 text-center"><p className="text-lg font-semibold">{t("No properties match your filters. Try widening your search.")}</p><a href={wa(t("Hello KGM Saudi Desk, I would like advice on property in Saudi Arabia."))} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">{t("Ask an advisor to search for you")}</a></div>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <PropertyCard key={p.id} p={p} cityName={labels.cityNames[p.city]} status={labels.status[p.status]} onOpen={() => setDetail(p)} />)}</div>
        {shown.length < found.length && <div className="mt-8 text-center"><button type="button" onClick={() => setAll(true)} className="btn btn-line">{t("Show all {n} properties", { n: found.length })}</button></div>}
      </div>
      {compare.length > 0 && <PropertyCompareDrawer labels={labels} />}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.title ?? ""} side="end" width="42rem"
        footer={detail && (
          <div className="flex flex-wrap gap-3">
            <a href={wa(t("Hello KGM Saudi Desk, I would like to discuss: {title} ({id}).", { title: detail.title, id: detail.id }))} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><FaWhatsapp aria-hidden="true" className="size-5" />{t("Ask About This Property")}</a>
            {detail.rent && <button type="button" className="btn btn-line" onClick={() => { const p = detail; setDetail(null); setTimeout(() => analyse(p), 60); }}><LuCalculator aria-hidden="true" className="size-5" />{t("Model the yield")}</button>}
          </div>
        )}>
        {detail && (
          <>
            <div className="relative aspect-[16/10] overflow-hidden rounded-control"><Image src={`/images/realestate/${detail.image}.jpg`} alt="" fill sizes="42rem" className="object-cover" /></div>
            <p className="mt-6 text-muted">{labels.cityNames[detail.city]} · {detail.district}</p>
            <p className="num mt-1 text-2xl font-semibold text-kgm-emerald">{sar(detail.price, locale)}{detail.perYear && <span className="text-base font-normal text-muted"> {t("per year")}</span>}</p>
            <PropertyFacts p={detail} className="mt-2" />
            <p className="mt-6 font-semibold">{detail.highlight}</p><p className="mt-2 text-muted">{detail.description}</p>
            <dl className="num mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-control border border-line bg-line">
              {([[t("Property ID"), detail.id], [t("Status"), labels.status[detail.status]], detail.rent && [t("Est. Annual Rent"), sar(detail.rent, locale)], detail.grossYield && [t("Gross Yield"), `${detail.grossYield}%`], detail.score && [t("KGM rating"), `${detail.score}/10`]].filter(Boolean) as [string, string][]).map(([k, v]) => <div key={k} className="bg-white p-4"><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold"><bdi>{v}</bdi></dd></div>)}
            </dl>
            {detail.amenities.length > 0 && <><h3 className="mt-7 text-lg">{t("Amenities")}</h3><ul className="mt-3 grid grid-cols-2 gap-2">{detail.amenities.map((a) => <li key={a} className="flex gap-2"><LuCheck aria-hidden="true" className="mt-1 size-4 text-kgm-emerald" />{labels.amenities[a]}</li>)}</ul></>}
            <p className="mt-7 rounded-control bg-kgm-gold-tint p-4 text-sm text-kgm-gold-ink">{t("Illustrative listing with indicative figures. An advisor will confirm availability, eligibility and current pricing.")}</p>
          </>
        )}
      </Modal>
    </div>
  );
}
