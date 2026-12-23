"use client";
import Image from "next/image";
import { useState } from "react";
import { m } from "motion/react";
import { Modal } from "@/components/shared/Modal";
import type { Property } from "@/data/saudi-and-realestate";
import { useI18n } from "@/i18n/client";
import { num, sar } from "@/lib/format";
import { useAlAqar } from "./AlAqarProvider";
import type { SearchLabels } from "./PropertySearchEngine";

export function ComparisonDrawer({ labels }: { labels: SearchLabels }) {
  const { t, locale } = useI18n();
  const { compare, toggle, clear } = useAlAqar();
  const [open, setOpen] = useState(false);
  const pct = (n: number | null) => (n ? <span dir="ltr">{n}%</span> : "–");
  const rows: [string, (p: Property) => React.ReactNode][] = [
    [t("Price"), (p) => <>{sar(p.price, locale)}{p.perYear && ` ${t("per year")}`}</>], [t("Location"), (p) => `${labels.cityNames[p.city]} · ${p.district}`],
    [t("Property Type"), (p) => labels.types.find((x) => x.id === p.type)?.label], [t("Status"), (p) => labels.status[p.status]],
    [t("Bedrooms"), (p) => p.beds || "–"], [t("Baths"), (p) => p.baths || "–"], [t("Area"), (p) => `${num(p.area, locale)} ${t("m²")}`],
    [t("Price per m²"), (p) => (p.perYear ? "–" : sar(Math.round(p.price / p.area), locale))], [t("Est. Annual Rent"), (p) => (p.rent ? sar(p.rent, locale) : "–")],
    [t("Gross Yield"), (p) => pct(p.grossYield)], [t("KGM rating"), (p) => (p.score ? <span dir="ltr">{p.score}/10</span> : "–")], [t("Amenities"), (p) => p.amenities.map((a) => labels.amenities[a]).join(", ") || "–"],
  ];
  return (
    <>
      <m.div initial={{ y: 80 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 380, damping: 36 }} className="on-dark sticky bottom-4 z-20 mt-8 flex flex-wrap items-center justify-between gap-3 rounded-panel bg-kgm-obsidian p-4 pe-20 text-white sm:pe-4 md:px-6">
        <p role="status" className="num font-medium">{t("{n} of 3 selected to compare", { n: compare.length })}</p>
        <div className="flex gap-2"><button type="button" onClick={clear} className="btn btn-ghost btn-sm">{t("Clear")}</button><button type="button" onClick={() => setOpen(true)} disabled={compare.length < 2} className="btn btn-gold btn-sm">{t("Compare Now")}</button></div>
      </m.div>
      <Modal open={open && compare.length > 0} onClose={() => setOpen(false)} title={t("Compare Properties")} side="end" width="64rem">
        <div className="overflow-x-auto"><table className="num w-full min-w-[38rem] table-fixed">
          <thead><tr className="align-bottom"><td className="w-36" />{compare.map((p) => <th key={p.id} scope="col" className="p-3 text-start font-normal"><span className="relative block aspect-[3/2] overflow-hidden rounded-control"><Image src={`/images/realestate/${p.image}.jpg`} alt="" fill sizes="16rem" className="object-cover" /></span><span className="mt-3 block font-editorial text-lg font-medium leading-snug">{p.title}</span><button type="button" onClick={() => toggle(p)} className="link py-1 text-sm">{t("Remove")}</button></th>)}</tr></thead>
          <tbody>{rows.map(([k, get]) => <tr key={k} className="border-t border-line align-top"><th scope="row" className="py-3.5 pe-3 text-start text-sm font-medium text-muted">{k}</th>{compare.map((p) => <td key={p.id} className="px-3 py-3.5 font-medium">{get(p)}</td>)}</tr>)}</tbody>
        </table></div>
      </Modal>
    </>
  );
}
