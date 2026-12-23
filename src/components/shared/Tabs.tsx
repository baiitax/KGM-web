"use client";
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { m } from "motion/react";

export interface TabItem { id: string; label: string; count?: number }
/** Accessible tablist with roving focus. Arrow keys follow reading direction. */
export function Tabs({ items, value, onChange, label, idBase, tone = "light", wrap, children }: { items: TabItem[]; value: string; onChange: (id: string) => void; label: string; idBase: string; tone?: "light" | "dark"; wrap?: boolean; children?: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const uid = useId();
  const onKey = (e: KeyboardEvent) => {
    const rtl = document.documentElement.dir === "rtl";
    const i = items.findIndex((x) => x.id === value);
    const step = e.key === "ArrowRight" ? (rtl ? -1 : 1) : e.key === "ArrowLeft" ? (rtl ? 1 : -1) : 0;
    const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : step ? (i + step + items.length) % items.length : -1;
    if (next < 0) return;
    e.preventDefault();
    onChange(items[next].id);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  const dark = tone === "dark";
  return (
    <>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKey} className={`${wrap ? "grid sm:grid-cols-2" : "flex overflow-x-auto"} gap-x-1 border-b [scrollbar-width:none] ${dark ? "border-white/15" : "border-line"}`}>
        {items.map((it) => {
          const on = it.id === value;
          return (
            <button key={it.id} type="button" role="tab" id={`${idBase}-tab-${it.id}`} aria-selected={on} aria-controls={`${idBase}-panel`} tabIndex={on ? 0 : -1} onClick={() => onChange(it.id)}
              className={`relative shrink-0 px-4 py-3.5 text-[0.9375rem] font-semibold ${wrap ? "text-start" : "whitespace-nowrap"} transition-colors -outline-offset-2 ${on ? (dark ? "text-white" : "text-kgm-emerald") : dark ? "text-slate-300 hover:text-white" : "text-muted hover:text-ink"}`}>
              {it.label}{it.count !== undefined && <span className="num ms-1.5 font-normal opacity-85">{it.count}</span>}
              {on && <m.span layoutId={`tab-${uid}`} transition={{ type: "spring", stiffness: 480, damping: 40 }} className={`absolute inset-x-0 bottom-0 h-0.5 ${dark ? "bg-kgm-gold" : "bg-kgm-emerald"}`} />}
            </button>
          );
        })}
      </div>
      {children && <div role="tabpanel" id={`${idBase}-panel`} aria-labelledby={`${idBase}-tab-${value}`} tabIndex={-1}>{children}</div>}
    </>
  );
}
