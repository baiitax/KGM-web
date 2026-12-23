"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { LuSearch } from "react-icons/lu";
import { Modal } from "@/components/shared/Modal";
import { useI18n } from "@/i18n/client";

export interface SearchEntry { g: string; t: string; d?: string; h: string; k?: string }
const EVENT = "kgm:palette";
export const openPalette = () => window.dispatchEvent(new Event(EVENT));
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Cmd/Ctrl+K search. The index is a static per-locale JSON file fetched on first open. */
export function CommandPalette() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [index, setIndex] = useState<(SearchEntry & { n: string })[] | null>(null);
  const [failed, setFailed] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } };
    const show = () => setOpen(true);
    document.addEventListener("keydown", key);
    window.addEventListener(EVENT, show);
    return () => { document.removeEventListener("keydown", key); window.removeEventListener(EVENT, show); };
  }, []);
  useEffect(() => {
    if (!open || index) return;
    fetch(`/${locale}/search-index`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((d: SearchEntry[]) => setIndex(d.map((e) => ({ ...e, n: norm(`${e.t} ${e.d ?? ""} ${e.k ?? ""} ${e.g}`) })))).catch(() => setFailed(true));
  }, [open, index, locale]);

  const results = useMemo(() => {
    if (!index) return [];
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return index.filter((e) => e.g === index[0].g);
    return index.filter((e) => words.every((w) => e.n.includes(w))).sort((a, b) => Number(norm(b.t).startsWith(words[0])) - Number(norm(a.t).startsWith(words[0]))).slice(0, 40);
  }, [index, q]);

  const close = () => { setOpen(false); setQ(""); setSel(0); };
  const go = (e: SearchEntry) => { close(); router.push(`/${locale}${e.h.replace(/^\/(?=#|$)/, "")}`); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" && results[sel]) { e.preventDefault(); go(results[sel]); }
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!d || !results.length) return;
    e.preventDefault();
    const n = (sel + d + results.length) % results.length;
    setSel(n);
    list.current?.querySelector(`#cmd-${n}`)?.scrollIntoView({ block: "nearest" });
  };
  return (
    <Modal open={open} onClose={close} title={t("Search KGM")} bare width="42rem">
      <div className="flex items-center gap-3 border-b border-line px-5">
        <LuSearch aria-hidden="true" className="size-5 text-muted" />
        <input autoFocus role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={results.length ? `cmd-${sel}` : undefined} aria-label={t("Search KGM")} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey}
          placeholder={t("Services, licences, projects, cities or ISIC codes")} className="h-15 w-full bg-transparent text-lg outline-none placeholder:text-slate-500" />
        <button type="button" onClick={close} className="rounded-control border border-line px-2 py-1 text-xs font-semibold text-muted hover:border-slate-400">{t("Close")}</button>
      </div>
      <ul ref={list} id="cmd-list" role="listbox" aria-label={t("Results")} className="max-h-[56dvh] overflow-y-auto overscroll-contain p-2">
        {results.map((e, i) => (
          <li key={`${e.g}-${e.t}-${i}`} role="presentation">
            {(i === 0 || results[i - 1].g !== e.g) && <div className="px-3 pb-1 pt-3 text-xs font-semibold text-muted">{e.g}</div>}
            <button type="button" id={`cmd-${i}`} role="option" aria-selected={i === sel} tabIndex={-1} onPointerMove={() => setSel(i)} onClick={() => go(e)} className={`flex w-full items-baseline justify-between gap-6 rounded-control px-3 py-2.5 text-start ${i === sel ? "bg-kgm-emerald-tint" : ""}`}>
              <span className="font-medium">{e.t}</span>{e.d && <span className="num max-w-[45%] shrink-0 truncate text-sm text-muted">{e.d}</span>}
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="px-5 pb-4 text-sm text-muted">{failed ? t("Search is unavailable right now. Please use the menu.") : !index ? t("Loading…") : !results.length ? t("No matches. Try a licence number, a city or a sector.") : ""}</p>
    </Modal>
  );
}
