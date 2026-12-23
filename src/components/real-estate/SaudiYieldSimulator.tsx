"use client";
import { useId, useState } from "react";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { useI18n } from "@/i18n/client";
import { num, sar } from "@/lib/format";
import { yieldModel } from "@/lib/yield";
import { useAlAqar } from "./AlAqarProvider";

const PRESETS = [
  { id: "malqa", label: "Al Malqa villa", price: 5_250_000, gross: 6.29 },
  { id: "kafd", label: "KAFD suite", price: 1_850_000, gross: 7.1 },
  { id: "neom", label: "NEOM townhouse", price: 2_900_000, gross: 8.2 },
];
const DEFAULTS = { price: 5_250_000, gross: 6.29, maint: 0.5, years: 5, occ: 92, fee: 8, down: 100, rate: 6, growth: 0 };
type Key = keyof typeof DEFAULTS;

/** Rent is price x gross yield. Maintenance is a yearly share of the price. */
export function SaudiYieldSimulator() {
  const { t, locale } = useI18n();
  const { seed } = useAlAqar();
  const [v, setV] = useState(DEFAULTS);
  const [last, setLast] = useState(seed);
  const [label, setLabel] = useState<string | null>(null);
  if (seed !== last) { setLast(seed); if (seed) { setV((o) => ({ ...o, price: seed.price, gross: seed.price ? (seed.rent / seed.price) * 100 : 0 })); setLabel(seed.label); } }
  const r = yieldModel({ ...v, rent: v.price * (v.gross / 100), costs: v.price * (v.maint / 100) });
  const uid = useId();
  const names: Record<string, string> = { malqa: t("Al Malqa villa"), kafd: t("KAFD suite"), neom: t("NEOM townhouse") };
  const preset = PRESETS.find((p) => p.price === v.price && p.gross === v.gross);
  const p = (n: number, d = 2) => <span dir="ltr">{num(n, locale, d)}%</span>;
  const money = (n: number) => sar(Math.round(n), locale);
  const range = (k: Key, name: string, min: number, max: number, step: number, show: React.ReactNode, hint?: string) => (
    <div>
      <div className="flex items-baseline justify-between gap-3"><label htmlFor={uid + k} className="text-sm font-semibold">{name}</label><output htmlFor={uid + k} className="num font-semibold text-kgm-emerald"><bdi>{show}</bdi></output></div>
      <input id={uid + k} type="range" min={min} max={max} step={step} value={v[k]} aria-valuetext={k === "price" ? money(v.price) : undefined} aria-describedby={hint ? uid + k + "h" : undefined} onChange={(e) => { setV({ ...v, [k]: Number(e.target.value) }); if (k === "price" || k === "gross") setLabel(null); }} />
      {hint && <p id={uid + k + "h"} className="num text-sm text-muted">{hint}</p>}
    </div>
  );
  const rows = [
    [t("Rent collected"), money(r.collected)], [t("Management fee"), `− ${money(r.fee)}`], [t("Maintenance"), `− ${money(v.price * (v.maint / 100))}`], [t("Net Operating Income"), money(r.noi)],
    v.down < 100 && [t("Annual financing cost"), `− ${money(r.interest)}`], [t("Annual cash flow"), money(r.cash)], v.down < 100 && [t("Cash-on-Cash Return"), p(r.coc, 1)],
    v.growth !== 0 && [t("Est. Property Value"), money(r.value)], [t("Total return over {n} years", { n: v.years }), money(r.total)],
  ].filter(Boolean) as [string, React.ReactNode][];
  const peak = Math.max(Math.abs(r.cash * v.years), 1);
  return (
    <div className="grid overflow-hidden rounded-panel border border-line lg:grid-cols-[1.1fr_1fr]">
      <div className="bg-white p-6 md:p-9">
        <div role="group" aria-label={t("Start from an example")} className="flex flex-wrap items-center gap-2">
          <span className="me-1 text-sm font-semibold">{t("Start from an example")}</span>
          {PRESETS.map((x) => <button key={x.id} type="button" aria-pressed={preset?.id === x.id} onClick={() => { setV({ ...v, price: x.price, gross: x.gross }); setLabel(null); }} className={`min-h-10 rounded-control border px-3.5 text-sm font-medium ${preset?.id === x.id ? "border-kgm-emerald bg-kgm-emerald text-white" : "border-slate-300 hover:border-ink"}`}>{names[x.id]}</button>)}
        </div>
        {label && <p className="mt-5 rounded-control bg-kgm-emerald-tint px-4 py-3 text-sm font-medium text-kgm-emerald">{t("Modelling: {title}", { title: label })}</p>}
        <div className="mt-7 space-y-6">
          {range("price", t("Purchase price"), 500_000, 12_000_000, 50_000, money(v.price))}
          {range("gross", t("Gross rental yield"), 0, 12, 0.01, p(v.gross), t("Rent of {amount} a year", { amount: money(v.price * (v.gross / 100)) }))}
          {range("maint", t("Maintenance, share of price per year"), 0, 3, 0.1, p(v.maint, 1))}
          {range("years", t("Holding period"), 1, 15, 1, t("{n} years", { n: v.years }))}
        </div>
        <details className="mt-7 border-t border-line pt-5"><summary className="link inline-block py-1">{t("Adjust occupancy, fees, financing and growth")}</summary><div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {range("occ", t("Occupancy"), 40, 100, 1, p(v.occ))}{range("fee", t("Management fee"), 0, 20, 0.5, p(v.fee))}{range("down", t("Down Payment"), 10, 100, 5, p(v.down))}{range("rate", t("Financing Rate"), 0, 12, 0.25, p(v.rate))}{range("growth", t("Annual Appreciation"), -5, 10, 0.5, p(v.growth))}
        </div></details>
      </div>
      <div className="on-dark relative isolate bg-kgm-obsidian p-6 text-white md:p-9">
        <HijaziRawashinLattice />
        <div role="status" className="grid grid-cols-2 gap-6"><div><p className="text-slate-300">{t("Gross Yield")}</p><p className="num mt-1 font-display text-4xl font-semibold">{p(r.gross)}</p></div><div><p className="text-slate-300">{t("Net Yield")}</p><p className="num mt-1 font-display text-4xl font-semibold text-kgm-gold">{p(r.net)}</p></div></div>
        <dl className="num mt-7 border-t border-white/15">{rows.map(([k, x]) => <div key={k} className="flex justify-between gap-6 border-b border-white/10 py-2.5"><dt className="text-slate-300">{k}</dt><dd className="font-semibold"><bdi>{x}</bdi></dd></div>)}</dl>
        <figure className="mt-7">
          <figcaption className="flex justify-between gap-4 text-sm text-slate-300"><span>{t("Cash returned, year by year")}</span><bdi className="num font-semibold text-white">{money(r.cash * v.years)}</bdi></figcaption>
          <div aria-hidden="true" className="mt-3 flex h-24 items-end gap-1.5">{Array.from({ length: v.years }, (_, i) => <span key={i} className={`flex-1 rounded-t-sm ${r.cash < 0 ? "bg-red-400" : "bg-kgm-gold"}`} style={{ height: `${Math.max((Math.abs(r.cash * (i + 1)) / peak) * 100, 2)}%` }} />)}</div>
        </figure>
        <p className="mt-6 text-sm text-slate-300">{t("Estimates only, before transaction tax and fees. Financing is modelled as interest only. Riyadh rents are frozen until September 2030, so growth starts at zero. This is not financial advice.")}{preset?.id === "neom" && <> {t("Work on The Line has been reported as paused until after 2030, so treat the NEOM yield as a projection.")}</>}</p>
      </div>
    </div>
  );
}
