"use client";
import Image from "next/image";
import { LuBath, LuBedDouble, LuMaximize } from "react-icons/lu";
import type { Property } from "@/data/saudi-and-realestate";
import { useI18n } from "@/i18n/client";
import { num, sar } from "@/lib/format";
import { useAlAqar } from "./AlAqarProvider";

export function PropertyFacts({ p, className = "" }: { p: Property; className?: string }) {
  const { t, locale } = useI18n();
  return (
    <ul className={`num flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-muted ${className}`}>
      {p.beds > 0 && <li className="flex items-center gap-1.5"><LuBedDouble aria-hidden="true" className="size-4" />{p.beds} {t("Beds")}</li>}
      {p.baths > 0 && <li className="flex items-center gap-1.5"><LuBath aria-hidden="true" className="size-4" />{p.baths} {t("Baths")}</li>}
      <li className="flex items-center gap-1.5"><LuMaximize aria-hidden="true" className="size-4" />{num(p.area, locale)} {t("m²")}</li>
    </ul>
  );
}

export function PropertyCard({ p, cityName, status, onOpen }: { p: Property; cityName: string; status: string; onOpen: () => void }) {
  const { t, locale } = useI18n();
  const { compare, toggle } = useAlAqar();
  const on = compare.some((x) => x.id === p.id);
  return (
    <article className="panel flex flex-col overflow-hidden">
      <div className="relative aspect-[3/2]"><Image src={`/images/realestate/${p.image}.jpg`} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
        <div className="absolute start-3 top-3 flex gap-2">{p.featured && <span className="tag bg-kgm-gold text-kgm-obsidian">{t("Featured")}</span>}<span className="tag bg-white/95">{status}</span></div>
        <span className="tag absolute bottom-3 start-3 bg-kgm-obsidian/90 text-white">{t("Indicative")}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-sm text-muted">{cityName} · {p.district}</p>
        <h3 className="mt-1 font-editorial text-xl font-medium"><button type="button" onClick={onOpen} className="text-start hover:text-kgm-emerald hover:underline hover:underline-offset-4">{p.title}</button></h3>
        <p className="num mt-3 text-xl font-semibold text-kgm-emerald">{sar(p.price, locale)}{p.perYear && <span className="text-base font-normal text-muted"> {t("per year")}</span>}</p>
        <PropertyFacts p={p} className="mt-2" />
        {(p.grossYield || p.score) && <dl className="num mt-4 flex gap-8 border-t border-line pt-4">{p.grossYield && <div><dt className="text-sm text-muted">{t("Gross Yield")}</dt><dd className="font-semibold"><span dir="ltr">{p.grossYield}%</span></dd></div>}{p.score && <div><dt className="text-sm text-muted">{t("KGM rating")}</dt><dd className="font-semibold"><span dir="ltr">{p.score}/10</span></dd></div>}</dl>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <button type="button" onClick={onOpen} className="btn btn-line btn-sm">{t("View details")}</button>
          <label className={`flex min-h-10 items-center gap-2 text-sm font-medium ${!on && compare.length >= 3 ? "text-slate-500" : "cursor-pointer"}`}><input type="checkbox" checked={on} disabled={!on && compare.length >= 3} onChange={() => toggle(p)} className="size-4.5 accent-kgm-emerald" />{t("Compare")}<span className="sr-only">: {p.title}</span></label>
        </div>
      </div>
    </article>
  );
}
