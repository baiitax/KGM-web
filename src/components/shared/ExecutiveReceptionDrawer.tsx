"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuBadgeCheck, LuInfo } from "react-icons/lu";
import { ArewaGeometricGrid } from "@/components/cultural/ArewaGeometricGrid";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { useI18n } from "@/i18n/client";
import { isSaudiPath } from "@/lib/corridor";
import { EnquiryForm } from "./EnquiryForm";
import { Icon } from "./Icon";
import { Modal } from "./Modal";
import { RECEPTION_EVENT } from "./PartnerButton";
import { PATHWAY_IDS, usePathways, type PathwayId } from "./pathways";

/** Zaure (the Hausa entrance hall) on Nigerian pages; Majlis on Saudi pages. */
export function ExecutiveReceptionDrawer() {
  const { t, locale } = useI18n();
  const saudi = isSaudiPath(usePathname());
  const paths = usePathways();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<PathwayId | null>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const show = (e: Event) => { moved.current = false; setId((e as CustomEvent<PathwayId | null>).detail); setOpen(true); };
    window.addEventListener(RECEPTION_EVENT, show);
    return () => window.removeEventListener(RECEPTION_EVENT, show);
  }, []);
  useEffect(() => { if (open && moved.current) { top.current?.focus(); top.current?.scrollIntoView({ block: "center" }); } }, [id, open]);
  const go = (x: PathwayId | null) => { moved.current = true; setId(x); };
  const p = id && paths[id];
  const order = saudi ? (["saudi", "property", "tender", "fintech"] as PathwayId[]) : PATHWAY_IDS;
  return (
    <Modal open={open} onClose={() => setOpen(false)} title={saudi ? t("The Majlis, KGM Saudi Desk") : t("The Zaure, KGM Executive Reception")} side="end" width="44rem">
      {!p && (
        <div className="on-dark relative isolate -mx-5 -mt-6 mb-6 overflow-hidden bg-kgm-obsidian px-5 py-8 text-white md:-mx-7 md:px-7">
          {saudi ? <HijaziRawashinLattice /> : <ArewaGeometricGrid opacity={0.05} />}
          {saudi ? <p lang="ar" dir="rtl" className="w-fit font-calligraphy text-3xl text-kgm-gold">أهلاً وسهلاً، مرحباً بكم</p> : <p lang="ha" dir="ltr" className="w-fit font-editorial text-3xl text-kgm-gold">Sannu da zuwa</p>}
          {locale !== "ar" && saudi && <p className="mt-1 text-kgm-gold">Ahlan wa Sahlan — Marhaban bikum</p>}
          <p className="mt-3 max-w-lg text-slate-200">{saudi ? t("Welcome. Tell us what brings you to the Kingdom and the right consultant will receive you.") : t("Welcome. In a Hausa home, the zaure is where guests are received first. Tell us what brings you, and we will seat you with the right person.")}</p>
        </div>
      )}
      <h3 ref={top} tabIndex={-1} className="text-2xl outline-none">{p ? p.label : t("How can we receive you?")}</h3>
      {p && id ? (
        <>
          <p className="mt-2 text-muted">{p.intro}</p>
          <PathwayExtras pathway={p} />
          <button type="button" onClick={() => go(null)} className="link mt-5 inline-flex min-h-8 items-center gap-2 text-sm"><LuArrowLeft aria-hidden="true" className="flip size-4" />{t("Choose another route")}</button>
          <div className="mt-5"><EnquiryForm key={id} type={p.label} extras={p.extras} file={p.file} messageLabel={p.messageLabel} submitLabel={p.submit} /></div>
        </>
      ) : (
        <ul className="mt-5 border-t border-line">
          {order.map((k) => (
            <li key={k} className="border-b border-line">
              <button type="button" onClick={() => go(k)} className="group flex w-full items-center gap-5 py-5 text-start -outline-offset-2 hover:bg-canvas">
                <Icon name={paths[k].icon} className="size-7 shrink-0 text-kgm-emerald" />
                <span className="flex-1"><span className="block font-display text-lg font-semibold group-hover:text-kgm-emerald">{paths[k].label}</span><span className="mt-0.5 block text-[0.9375rem] text-muted">{paths[k].intro}</span></span>
                <LuArrowRight aria-hidden="true" className="flip size-5 shrink-0 text-muted" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

export function PathwayExtras({ pathway: p }: { pathway: { badges?: string[]; note?: string } }) {
  return (
    <>
      {p.badges && <ul className="mt-4 flex flex-wrap gap-2">{p.badges.map((b) => <li key={b} dir="ltr" className="tag bg-kgm-emerald-tint font-mono text-kgm-emerald"><LuBadgeCheck aria-hidden="true" className="size-4" />{b}</li>)}</ul>}
      {p.note && <p className="mt-4 flex gap-2.5 rounded-control bg-kgm-gold-tint px-4 py-3 text-sm text-kgm-gold-ink"><LuInfo aria-hidden="true" className="mt-0.5 size-4 shrink-0" />{p.note}</p>}
    </>
  );
}
