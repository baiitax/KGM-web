"use client";
import Image from "next/image";
import { useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { LuChevronLeft, LuChevronRight, LuDownload, LuFileText, LuPrinter, LuSearch } from "react-icons/lu";
import { Icon } from "@/components/shared/Icon";
import { Modal } from "@/components/shared/Modal";
import { COMPANY } from "@/data/company";
import type { IsicSector } from "@/data/services-and-isic";
import { useI18n } from "@/i18n/client";

export function RecordViewer({ pages, className = "btn btn-line" }: { pages: string[]; className?: string }) {
  const { t } = useI18n();
  const [page, setPage] = useState<number | null>(null);
  const n = page ?? 0;
  const go = (d: number) => setPage((n + d + pages.length) % pages.length);
  return (
    <>
      <button type="button" className={className} onClick={() => setPage(0)}><LuFileText aria-hidden="true" className="size-5" />{t("View registration record")}</button>
      <Modal open={page !== null} onClose={() => setPage(null)} title={t("Official Registration Record")} width="68rem"
        footer={
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => go(-1)} className="btn btn-line btn-sm"><LuChevronLeft aria-hidden="true" className="flip size-4" />{t("Previous")}</button>
            <span role="status" className="num font-semibold">{t("Page {n} of {total}", { n: n + 1, total: pages.length })}</span>
            <button type="button" onClick={() => go(1)} className="btn btn-line btn-sm">{t("Next")}<LuChevronRight aria-hidden="true" className="flip size-4" /></button>
          </div>
        }>
        <div onKeyDown={(e) => { const rtl = document.documentElement.dir === "rtl" ? -1 : 1; if (e.key === "ArrowRight") go(rtl); if (e.key === "ArrowLeft") go(-rtl); }}>
          <Image key={n} loading="eager" src={pages[n]} alt={t("Registration record excerpt, page {n}", { n: n + 1 })} width={1600} height={900} className="w-full rounded-control border border-line" />
          <div className="mt-4 flex flex-wrap gap-2">{pages.map((p, i) => <button key={p} type="button" onClick={() => setPage(i)} aria-label={t("Page {n} of {total}", { n: i + 1, total: pages.length })} aria-current={i === n ? "page" : undefined} className={`num grid size-10 place-items-center rounded-control border font-semibold ${i === n ? "border-kgm-emerald bg-kgm-emerald text-white" : "border-line hover:border-slate-400"}`}>{i + 1}</button>)}</div>
        </div>
      </Modal>
    </>
  );
}

export function IsicRegistryExplorer({ sectors, pages, total, children }: { sectors: IsicSector[]; pages: string[]; total: number; children: ReactNode }) {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [sector, setSector] = useState("all");
  const [closed, setClosed] = useState<Set<string>>(new Set());
  useEffect(() => { const p = new URLSearchParams(window.location.search).get("q"); if (p) setQ(p); }, []);
  const dq = useDeferredValue(q);
  const shown = useMemo(() => {
    const words = dq.toLowerCase().split(/\s+/).filter(Boolean);
    return sectors.filter((s) => sector === "all" || s.id === sector).map((s) => ({ ...s, items: s.items.filter((i) => words.every((w) => `${i.code} ${i.label}`.toLowerCase().includes(w))) })).filter((s) => s.items.length);
  }, [sectors, sector, dq]);
  const count = shown.reduce((n, s) => n + s.items.length, 0);
  const exportCsv = () => {
    const cell = (v: string) => `"${v.replaceAll('"', '""')}"`;
    const lines = [[t("ISIC code"), t("Activity"), t("Sector")], ...shown.flatMap((s) => s.items.map((i) => [i.code, i.label, s.title]))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff", lines.map((l) => l.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = `kgm-isic-activities${sector === "all" ? "" : `-${sector}`}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <>
    <div className="wrap py-12 md:py-16">
      {children}
      <div className="panel flex flex-wrap items-center justify-between gap-6 border-kgm-gold/40 bg-kgm-gold-tint p-6 md:p-7">
        <div className="max-w-2xl"><p className="font-display text-xl font-semibold">{t("300+ registered corporate business activities")}</p><p className="mt-1 text-muted">{t("The {total} entries below are itemised from the registration record. View the record for page excerpts, or ask us for the full certified schedule.", { total })}</p></div>
        <RecordViewer pages={pages} className="btn btn-primary" />
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <label htmlFor="isic-q" className="mb-1.5 block text-sm font-semibold">{t("Search by code or keyword")}</label>
          <div className="relative"><LuSearch aria-hidden="true" className="absolute start-3.5 top-3.5 size-4.5 text-muted" /><input id="isic-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("e.g. 6201 or wiring")} className="field ps-10" /></div>
          <div role="group" aria-label={t("Filter by sector")} className="mt-5 flex gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {[{ id: "all", title: t("All sectors"), items: { length: total }, icon: "library" }, ...sectors].map((s) => (
              <button key={s.id} type="button" aria-pressed={sector === s.id} onClick={() => setSector(s.id)} className={`flex shrink-0 items-center justify-between gap-4 rounded-control border px-3 py-2.5 text-start text-sm font-medium lg:border-transparent ${sector === s.id ? "border-kgm-emerald bg-kgm-emerald-tint text-kgm-emerald" : "border-line hover:bg-white"}`}><span>{s.title}</span><span className="num text-muted">{s.items.length}</span></button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-4 flex min-h-10 flex-wrap items-center justify-between gap-3">
            <p role="status" className="num font-semibold">{t("{n} activities shown", { n: count })}</p>
            {count > 0 && <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn-line btn-sm" onClick={exportCsv}><LuDownload aria-hidden="true" className="size-4" />{t("Download CSV")}</button>
              <button type="button" className="btn btn-line btn-sm" onClick={() => window.print()}><LuPrinter aria-hidden="true" className="size-4" />{t("Print list")}</button>
              <button type="button" className="link min-h-8 text-sm" onClick={() => setClosed(closed.size ? new Set() : new Set(sectors.map((s) => s.id)))}>{closed.size ? t("Expand all") : t("Collapse all")}</button></div>}
          </div>
          {!count && <div className="panel p-10 text-center"><p className="font-semibold">{t("No activities match that search.")}</p><button type="button" className="btn btn-line btn-sm mt-4" onClick={() => { setQ(""); setSector("all"); }}>{t("Clear search")}</button></div>}
          <div className="space-y-4">
            {shown.map((s) => {
              const isOpen = !closed.has(s.id) || !!dq;
              return (
                <section key={s.id} className="panel overflow-hidden">
                  <h2 className="font-sans text-base leading-normal tracking-normal"><button type="button" aria-expanded={isOpen} onClick={() => setClosed((c) => { const n = new Set(c); if (n.has(s.id)) n.delete(s.id); else n.add(s.id); return n; })} className="flex w-full items-center gap-4 p-5 text-start -outline-offset-2 hover:bg-canvas">
                    <Icon name={s.icon} className="size-6 shrink-0 text-kgm-emerald" /><span className="flex-1"><span className="block font-display text-lg font-semibold">{s.title}</span><span className="block text-sm font-normal text-muted">{s.description}</span></span><span className="num tag bg-slate-100">{s.items.length}</span>
                  </button></h2>
                  {isOpen && <ul className="grid border-t border-line md:grid-cols-2">{s.items.map((i, n) => <li key={`${i.code}-${n}`} className="flex gap-4 border-b border-line/70 px-5 py-3 text-[0.9375rem]"><span dir="ltr" className="pt-px font-mono text-sm font-semibold text-kgm-emerald">{i.code}</span><span>{i.label}</span></li>)}</ul>}
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
    <div className="print-only">
      <p style={{ fontSize: "18pt", fontWeight: 700, color: "#064e3b" }}>{t("Registered Business Activities")}</p>
      <p><bdi>{COMPANY.legalName} · {COMPANY.rc}</bdi> · {t("{n} activities shown", { n: count })}</p>
      {shown.map((s) => <section key={s.id}><h2>{s.title} ({s.items.length})</h2><table style={{ width: "100%" }}><tbody>{s.items.map((i, n) => <tr key={`${i.code}-${n}`}><td style={{ width: "22mm" }}><bdi dir="ltr">{i.code}</bdi></td><td>{i.label}</td></tr>)}</tbody></table></section>)}
    </div>
    </>
  );
}
