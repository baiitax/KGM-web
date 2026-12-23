"use client";
import Image from "next/image";
import { useState } from "react";
import { m } from "motion/react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { Tabs } from "@/components/shared/Tabs";
import type { Vertical } from "@/data/services-and-isic";
import { LocaleLink, useI18n } from "@/i18n/client";

export function VerticalDetailTabs({ verticals }: { verticals: Vertical[] }) {
  const { t } = useI18n();
  const [id, setId] = useState(verticals[0].id);
  const v = verticals.find((x) => x.id === id)!;
  return (
    <Tabs items={verticals.map((x) => ({ id: x.id, label: x.short }))} value={id} onChange={setId} label={t("Core Verticals")} idBase="vert">
      <m.div key={id} initial={{ opacity: 0.001 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="grid gap-10 pt-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <h3 className="text-2xl md:text-3xl">{v.title}</h3>
          <p className="mt-4 text-lg text-muted">{v.summary}</p>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">{v.capabilities.map((c) => <li key={c} className="flex gap-2.5 font-medium"><LuCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-emerald" />{c}</li>)}</ul>
          <LocaleLink href={`/services#${v.id}`} className="btn btn-line mt-8">{t("See this vertical")}<LuArrowRight aria-hidden="true" className="flip size-4" /></LocaleLink>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-panel"><Image src={v.image} alt="" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" /></div>
      </m.div>
    </Tabs>
  );
}
