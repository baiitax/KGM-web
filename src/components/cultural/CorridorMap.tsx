"use client";
import { useState } from "react";
import { LuArrowRight, LuCheck, LuMapPin } from "react-icons/lu";
import { m } from "motion/react";
import type { Office } from "@/data/company";
import type { HUBS } from "@/data/corridor";
import { LocaleLink, useI18n } from "@/i18n/client";
import { DESKS, deskState, type Corridor } from "@/lib/corridor";
import { useNow } from "./useNow";

type Hub = (typeof HUBS)[number] & { offices: Office[] };
/** Positions on the 1000-wide map (see public/images/corridor-map.svg) and the frame shown on screen. */
const XY: Record<string, [number, number]> = { kano: [332, 435], abuja: [321, 467], maiduguri: [382, 437], makkah: [672, 332] };
const VIEW = { x: 163, y: 108, w: 707, h: 589 };
const MAP_H = 761;
const SIDE: Record<string, string> = { kano: "end-full me-1", abuja: "end-full me-1", maiduguri: "start-full ms-1", makkah: "start-full ms-1" };

export function CorridorMap({ hubs }: { hubs: Hub[] }) {
  const { t } = useI18n();
  const now = useNow();
  const [id, setId] = useState("kano");
  const hub = hubs.find((h) => h.id === id)!;
  const state = now && deskState(hub.desk as Corridor, now);
  return (
    <div className="grid overflow-hidden rounded-panel border border-white/12 lg:grid-cols-[1.55fr_1fr]">
      <div dir="ltr" className="relative aspect-[6/5] overflow-hidden bg-[#0b1526] lg:aspect-auto lg:min-h-[30rem]">
        <div className="absolute left-1/2 top-1/2 aspect-[6/5] w-full -translate-x-1/2 -translate-y-1/2">
          <div className="absolute" style={{ width: `${(1000 / VIEW.w) * 100}%`, height: `${(MAP_H / VIEW.h) * 100}%`, left: `${(-VIEW.x / VIEW.w) * 100}%`, top: `${(-VIEW.y / VIEW.h) * 100}%` }}>
            <img src="/images/corridor-map.svg" alt="" loading="lazy" className="absolute inset-0 size-full max-w-none" />
            <svg viewBox={`0 0 1000 ${MAP_H}`} aria-hidden="true" className="absolute inset-0 size-full" fill="none">
              {["abuja", "maiduguri"].map((k) => <path key={k} d={`M${XY.kano.join(" ")}L${XY[k].join(" ")}`} stroke="#c59b48" strokeOpacity="0.55" strokeDasharray="3 4" />)}
              <m.path d="M332 435Q482 282 672 332" stroke="#c59b48" strokeWidth="1.75" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
            </svg>
            {hubs.map((h) => (
              <button key={h.id} type="button" tabIndex={-1} aria-hidden="true" onClick={() => setId(h.id)} style={{ left: `${XY[h.id][0] / 10}%`, top: `${(XY[h.id][1] / MAP_H) * 100}%` }} className="group absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center">
                <span className={`rounded-full border-2 transition-all ${id === h.id ? "size-4 border-white bg-kgm-gold" : "size-3 border-kgm-gold bg-[#0b1526] group-hover:bg-kgm-gold"}`} />
                <span className={`absolute whitespace-nowrap text-xs font-semibold sm:text-sm ${SIDE[h.id]} ${id === h.id ? "text-white" : "text-slate-300"}`}>{h.city}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col border-white/12 bg-kgm-obsidian-raised max-lg:border-t lg:border-s">
        <div role="group" aria-label={t("Choose a desk")} className="grid grid-cols-4 border-b border-white/12">
          {hubs.map((h) => <button key={h.id} type="button" aria-pressed={id === h.id} aria-controls="hub-detail" onClick={() => setId(h.id)} className={`min-h-12 border-b-2 px-1 text-sm font-semibold -outline-offset-4 ${id === h.id ? "border-kgm-gold text-white" : "border-transparent text-slate-300 hover:text-white"}`}>{h.city}</button>)}
        </div>
        <div id="hub-detail" aria-live="polite" className="flex flex-1 flex-col p-6 md:p-7">
          <h3 className="text-xl">{hub.name}</h3>
          <p className="num mt-1 flex flex-wrap gap-x-4 text-sm text-slate-300"><span className="inline-flex items-center gap-1.5"><LuMapPin aria-hidden="true" className="size-3.5 text-kgm-gold" /><bdi dir="ltr">{hub.coords}</bdi></span>
            <span aria-live="off"><bdi dir="ltr">{state?.time ?? "--:--"} {DESKS[hub.desk as Corridor].zone}</bdi>{state && <> · <span className={state.open ? "text-emerald-300" : ""}>{state.open ? t("Open now") : t("Closed now")}</span></>}</span></p>
          <p className="mt-4 text-slate-200">{hub.text}</p>
          <ul className="mt-4 space-y-1.5 text-[0.9375rem]">{hub.capabilities.map((c) => <li key={c} className="flex gap-2.5"><LuCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-gold" />{c}</li>)}</ul>
          <h4 className="mt-6 text-sm text-slate-300">{t("Flagship work")}</h4>
          <ul className="mt-1">{hub.projects.map((p) => <li key={p.title}><LocaleLink href={p.ref ? `/projects#${p.ref}` : "/real-estate"} className="flex items-baseline justify-between gap-4 border-t border-white/12 py-2.5 text-[0.9375rem] font-medium hover:text-kgm-gold"><span>{p.title}</span>{p.year ? <span className="num shrink-0 text-sm text-slate-300">{p.year}</span> : <LuArrowRight aria-hidden="true" className="flip size-4 shrink-0" />}</LocaleLink></li>)}</ul>
          <div className="mt-auto space-y-2 border-t border-white/12 pt-4 text-sm text-slate-300">{hub.offices.map((o) => <p key={o.id}>{hub.offices.length > 1 && <strong className="font-semibold text-slate-200">{o.role}: </strong>}{o.address}</p>)}</div>
        </div>
      </div>
    </div>
  );
}
