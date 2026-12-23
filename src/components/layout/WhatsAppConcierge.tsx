"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuX } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { AnimatePresence, m } from "motion/react";
import { useI18n } from "@/i18n/client";
import { wa } from "@/lib/format";
import { isSaudiPath } from "./TopUtilityBar";

export function WhatsAppConciergeWidget() {
  const { t } = useI18n();
  const path = usePathname();
  const saudi = isSaudiPath(path);
  const estate = path.includes("/real-estate");
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);
  const actions = {
    partner: [t("Partner with Us"), t("Hello KGM, I would like to discuss a partnership.")],
    services: [t("Explore Services"), t("Hello KGM, I would like to know more about your services.")],
    compliance: [t("Compliance Verification"), t("Hello KGM, I need to verify your registrations and certificates.")],
    misa: [t("Saudi MISA Setup"), t("Hello KGM Saudi Desk, I would like help setting up a company in Saudi Arabia.")],
    property: [t("Al-Aqar Property Advisory"), t("Hello KGM Saudi Desk, I would like advice on property in Saudi Arabia.")],
  };
  const order: (keyof typeof actions)[] = estate ? ["property", "misa", "compliance", "partner", "services"] : saudi ? ["misa", "property", "compliance", "partner", "services"] : ["partner", "services", "compliance", "misa", "property"];
  return (
    <aside aria-label={t("WhatsApp concierge")} className="no-print fixed bottom-5 end-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <m.div key="panel" id="wa-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ type: "spring", stiffness: 460, damping: 36 }} className="w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-panel border border-line bg-white shadow-xl shadow-slate-900/10">
            <div className={`on-dark p-5 text-white ${saudi ? "girih bg-kgm-obsidian" : "bg-kgm-emerald"}`}>
              <p className="font-display text-lg font-semibold">{saudi ? t("KGM Saudi Desk") : t("KGM Support")}</p>
              <p className="mt-1 text-sm text-slate-200">{saudi ? t("Ahlan wa Sahlan. What brings you to the Kingdom?") : t("Welcome to KGM — Kurra Greenfield Merchants! How can we help you today?")}</p>
            </div>
            <ul className="p-2">
              {order.map((k) => <li key={k}><a href={wa(actions[k][1])} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-control px-3 py-3 font-medium hover:bg-canvas">{actions[k][0]}<LuArrowRight aria-hidden="true" className="flip size-4 text-kgm-emerald" /></a></li>)}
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
