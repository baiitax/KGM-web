"use client";
import Image from "next/image";
import { useI18n } from "@/i18n/client";
import { NO_FILTERS, jump, useAlAqar } from "./AlAqarProvider";

export function CityExplorer({ cities }: { cities: { id: string; name: string; count: number; image: string; note: string }[] }) {
  const { t } = useI18n();
  const { setFilters } = useAlAqar();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cities.map((c) => (
        <li key={c.id}><button type="button" onClick={() => { setFilters({ ...NO_FILTERS, city: c.id }); jump("search"); }} className="on-dark group relative isolate flex h-72 w-full flex-col justify-end overflow-hidden rounded-panel p-6 text-start text-white">
          <Image src={`/images/realestate/${c.image}.jpg`} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-[1.03]" /><span className="absolute inset-0 -z-10 bg-linear-to-t from-kgm-obsidian to-kgm-obsidian/10" />
          <span className="font-editorial text-2xl font-medium">{c.name}</span><span className="num mt-0.5 font-semibold text-[#e3c88f]">{t("{n}+ developments", { n: c.count })}</span><span className="mt-2 text-slate-200">{c.note}</span>
        </button></li>
      ))}
    </ul>
  );
}
