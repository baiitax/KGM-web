"use client";
import { useId, useState } from "react";
import { useI18n } from "@/i18n/client";
import { num, sar } from "@/lib/format";
import { yieldModel, type YieldInput } from "@/lib/yield";
import { useAlAqar } from "./AlAqarProvider";

const DEFAULTS: YieldInput = { price: 5_250_000, rent: 330_000, occ: 92, fee: 8, costs: 25_000, down: 100, rate: 6, growth: 0, years: 5 };

export function RoiYieldCalculator() {
  const { t, locale } = useI18n();
  const { seed } = useAlAqar();
  const [v, setV] = useState(DEFAULTS);
  const [last, setLast] = useState(seed);
  if (seed !== last) { setLast(seed); if (seed) setV((o) => ({ ...o, price: seed.price, rent: seed.rent })); }
  const r = yieldModel(v);
  const uid = useId();
  const p = (n: number, d = 2) => <span dir="ltr">{num(n, locale, d)}%</span>;
  const money = (n: number) => sar(Math.round(n), locale);
  const amount = (k: "price" | "rent" | "costs", label: string) => (
    <div><label htmlFor={uid + k} className="mb-1.5 block text-sm font-semibold">{label}</label><input id={uid + k} inputMode="numeric" dir="ltr" className="field num rtl:text-end" value={num(v[k], "en")} onChange={(e) => setV({ ...v, [k]: Math.min(Number(e.target.value.replace(/\D/g, "")) || 0, 1e10) })} /></div>
  );
  const range = (k: "occ" | "fee" | "down" | "rate" | "growth" | "years", label: string, min: number, max: number, step = 1, unit = "%") => (
    <div><div className="flex items-baseline justify-between gap-3"><label htmlFor={uid + k} className="text-sm font-semibold">{label}</label><output htmlFor={uid + k} dir="ltr" className="num font-semibold text-kgm-emerald">{v[k]}{unit}</output></div><input id={uid + k} type="range" min={min} max={max} step={step} value={v[k]} onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })} /></div>
  );
  const rows = [
    [t("Rent collected"), money(r.collected)], [t("Management fee"), `− ${money(r.fee)}`], [t("Other annual costs"), `− ${money(v.costs)}`], [t("Net Operating Income"), money(r.noi)],
    v.down < 100 && [t("Annual financing cost"), `− ${money(r.interest)}`], [t("Annual cash flow"), money(r.cash)], v.down < 100 && [t("Cash-on-Cash Return"), p(r.coc, 1)],
    v.growth !== 0 && [t("Est. Property Value"), money(r.value)], [t("Total return over {n} years", { n: v.years }), money(r.total)],
  ].filter(Boolean) as [string, React.ReactNode][];
  return (
    <div className="grid overflow-hidden rounded-panel border border-line lg:grid-cols-[1.1fr_1fr]">
      <div className="bg-white p-6 md:p-9">
        {seed && <p className="mb-5 rounded-control bg-kgm-emerald-tint px-4 py-3 text-sm font-medium text-kgm-emerald">{t("Modelling: {title}", { title: seed.label })}</p>}
        <div className="grid gap-5 sm:grid-cols-2">{amount("price", t("Purchase Price (SAR)"))}{amount("rent", t("Expected Annual Rent (SAR)"))}</div>
        <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">{range("occ", t("Occupancy"), 40, 100)}{range("fee", t("Management fee"), 0, 20, 0.5)}</div>
        <div className="mt-5 sm:max-w-[calc(50%-1rem)]">{amount("costs", t("Other annual costs (SAR)"))}</div>
        <details className="mt-7 border-t border-line pt-5"><summary className="link inline-block py-1">{t("Add financing and growth")}</summary><div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">{range("down", t("Down Payment"), 10, 100, 5)}{range("rate", t("Financing Rate"), 0, 12, 0.25)}{range("growth", t("Annual Appreciation"), -5, 10, 0.5)}{range("years", t("Holding Period (Years)"), 1, 15, 1, "")}</div></details>
      </div>
      <div className="on-dark girih bg-kgm-obsidian p-6 text-white md:p-9">
        <div role="status" className="grid grid-cols-2 gap-6"><div><p className="text-slate-300">{t("Gross Yield")}</p><p className="num mt-1 font-display text-4xl font-semibold">{p(r.gross)}</p></div><div><p className="text-slate-300">{t("Net Yield")}</p><p className="num mt-1 font-display text-4xl font-semibold text-kgm-gold">{p(r.net)}</p></div></div>
        <dl className="num mt-8 border-t border-white/15">{rows.map(([k, x]) => <div key={k} className="flex justify-between gap-6 border-b border-white/10 py-3"><dt className="text-slate-300">{k}</dt><dd className="font-semibold"><bdi>{x}</bdi></dd></div>)}</dl>
        <p className="mt-6 text-sm text-slate-300">{t("Estimates only, before transaction tax and fees. Financing is modelled as interest only. Riyadh rents are frozen until September 2030, so growth starts at zero. This is not financial advice.")}</p>
      </div>
    </div>
  );
}
