"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuX } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "@/i18n/client";
import { wa } from "@/lib/format";
import { ArewaGeometricGrid } from "@/components/cultural/ArewaGeometricGrid";
import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";
import { useNow } from "@/components/cultural/useNow";
import { COMPANY } from "@/data/company";
import { deskState, isSaudiPath } from "@/lib/corridor";

export function WhatsAppConciergeWidget() {
  const { t, locale } = useI18n();
  const path = usePathname();
  const saudi = isSaudiPath(path);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  const now = useNow();
  const desk = now && deskState(saudi ? "saudi" : "nigeria", now);
  const prompts = saudi ? [
    [t("MISA 100% Foreign Ownership Setup"), t("Hello KGM Saudi Desk, I would like help setting up a company in Saudi Arabia.")],
    [t("PRO & Iqama Advisory"), t("Hello KGM Saudi Desk, I would like advice on PRO services and Iqama.")],
    [t("Speak with a Makkah Property Advisor"), t("Hello KGM Saudi Desk, I would like advice on property in Saudi Arabia.")],
  ] : [
    [t("Partner With Us"), t("Hello KGM, I would like to discuss a partnership.")],
    [t("Request BPP/CAC Compliance Dossier"), t("Hello KGM, please send me your BPP and CAC compliance dossier.")],
    [t("Explore Core Verticals"), t("Hello KGM, I would like to know more about your services.")],
  ];
  return (
    <aside aria-label={t("WhatsApp concierge")} className="no-print fixed bottom-5 end-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <m.div key="panel" id="wa-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-panel border border-line bg-white shadow-xl shadow-slate-900/10">
            <div className={`on-dark relative isolate overflow-hidden p-5 text-white ${saudi ? "bg-kgm-obsidian" : "bg-kgm-emerald"}`}>
              {saudi ? <HijaziRawashinLattice /> : <ArewaGeometricGrid opacity={0.05} />}
              <p className="font-display text-lg font-semibold">{saudi ? t("KGM Saudi Desk") : t("KGM Support")}</p>
              {saudi ? <p className="mt-1 text-kgm-gold">{locale === "ar" ? "أهلاً وسهلاً، مرحباً بكم" : "Ahlan wa Sahlan — Marhaban bikum"}</p> : <p className="mt-1 text-sm text-emerald-50">{t("Welcome to KGM — Kurra Greenfield Merchants! How can we help you today?")}</p>}
              <p className="mt-3 text-sm text-slate-200">{saudi ? t(COMPANY.hoursSa) : t(COMPANY.hoursNg)}{desk && <> · {desk.open ? t("Open now") : t("Closed now")}</>}</p>
            </div>
            <ul className="p-2">
              {prompts.map(([label, text]) => <li key={label}><a href={wa(text)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-control px-3 py-3 font-medium hover:bg-canvas">{label}<LuArrowRight aria-hidden="true" className="flip size-4 shrink-0 text-kgm-emerald" /></a></li>)}
            </ul>
            <p className="border-t border-line px-5 py-3 text-sm text-muted">{t("Messages open securely in WhatsApp")}</p>
          </m.div>
        )}
      </AnimatePresence>
      <button ref={btn} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="wa-panel" aria-label={open ? t("Close WhatsApp concierge") : t("Open WhatsApp chat")} className="grid size-14 place-items-center rounded-full bg-[#0b7a4b] text-white shadow-lg shadow-slate-900/20 hover:bg-kgm-emerald">
        {open ? <LuX aria-hidden="true" className="size-6" /> : <FaWhatsapp aria-hidden="true" className="size-7" />}
      </button>
    </aside>
  );
}
