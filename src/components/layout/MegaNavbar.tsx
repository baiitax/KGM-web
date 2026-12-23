"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { AnimatePresence, m } from "motion/react";
import { LocaleLink, useI18n } from "@/i18n/client";
import { Icon } from "@/components/shared/Icon";
import { ArewaGeometricGrid } from "@/components/cultural/ArewaGeometricGrid";
import { PartnerButton } from "@/components/shared/PartnerButton";
import { openPalette } from "./CommandPalette";

interface Item { href: string; label: string; text: string; icon: string }
interface Column { title: string; text: string; href: string; icon: string; links: string[][] }
export interface NavEntry { href: string; label: string; menu?: { id: string; items?: Item[]; feature?: { href: string; label: string; text: string }; columns?: Column[] } }
type Entry = NavEntry;

export function MegaNavbar({ entries }: { entries: NavEntry[] }) {
  const { t, locale } = useI18n();
  const path = usePathname().replace(/^\/(en|fr|ar)/, "") || "/";
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const [prev, setPrev] = useState(path);
  if (prev !== path) { setPrev(path); setOpen(null); setMobile(false); }

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((id) => { if (id) nav.current?.querySelector<HTMLElement>(`[aria-controls="menu-${id}"]`)?.focus(); return null; });
      setMobile(false);
    };
    const out = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("pointerdown", out); };
  }, []);

  const active = (href: string, menu?: Entry["menu"]) => (href === "/" ? path === "/" : path.startsWith(href) || !!menu?.columns?.some((c) => path.startsWith(c.href)));
  const linkCls = (on: boolean, gold = false) => `flex h-full items-center gap-1 px-3 text-[0.9375rem] font-semibold border-b-2 border-t-2 border-t-transparent -outline-offset-4 ${gold ? `bg-sa-sand-tint/70 text-kgm-gold-ink ${on ? "border-b-kgm-gold-muted" : "border-b-transparent hover:border-b-kgm-gold"}` : on ? "border-b-kgm-emerald text-kgm-emerald" : "border-b-transparent hover:text-kgm-emerald"}`;
  const current = entries.find((e) => e.menu?.id === open)?.menu;

  return (
    <nav ref={nav} aria-label={t("Main navigation")} className="relative border-b border-line bg-white/85 backdrop-blur-md" onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(null); }}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <LocaleLink href="/" className="shrink-0" aria-label={`KGM. ${t("Home")}`}><Image src="/images/logo.png" alt="Kurra Greenfield Merchants Limited" width={172} height={95} preload className="h-11 w-auto" /></LocaleLink>
        <ul className="hidden h-full items-stretch lg:flex">
          {entries.map((e) => (
            <li key={e.label} onPointerEnter={(ev) => { if (ev.pointerType === "mouse") setOpen(e.menu?.id ?? null); }}>
              {e.menu ? (
                <button type="button" aria-expanded={open === e.menu.id} aria-controls={`menu-${e.menu.id}`} onClick={() => setOpen(open === e.menu!.id ? null : e.menu!.id)} className={linkCls(active(e.href, e.menu), e.menu.id === "saudi")}>
                  {e.label}<LuChevronDown aria-hidden="true" className={`size-4 transition-transform ${open === e.menu.id ? "rotate-180" : ""}`} />
                </button>
              ) : <LocaleLink href={e.href} aria-current={path === e.href ? "page" : undefined} className={linkCls(active(e.href))}>{e.label}</LocaleLink>}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={openPalette} aria-label={t("Search")} aria-keyshortcuts="Control+K Meta+K" className="flex min-h-10 items-center gap-2 rounded-control border border-line px-3 text-sm text-muted hover:border-slate-400">
            <LuSearch aria-hidden="true" className="size-4" />
          </button>
          <PartnerButton className="btn btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex" onOpen={() => setOpen(null)}>{t("Partner With Us")}</PartnerButton>
          <button type="button" className="grid size-10 place-items-center rounded-control border border-line lg:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? t("Close menu") : t("Open menu")} onClick={() => setMobile(!mobile)}>{mobile ? <LuX className="size-5" aria-hidden="true" /> : <LuMenu className="size-5" aria-hidden="true" />}</button>
        </div>
      </div>

      {entries.filter((e) => e.menu).map((e) => (
        <div key={e.menu!.id} id={`menu-${e.menu!.id}`} hidden={open !== e.menu!.id} className={`absolute inset-x-0 top-full hidden border-b border-line lg:not-[[hidden]]:block ${e.menu!.columns ? "bg-sa-limestone" : "bg-white"}`}>
          {current?.id === e.menu!.id && (
            <m.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="wrap py-8">
              {current.columns ? (
                <div className="grid grid-cols-2 divide-x divide-[#e6dccb] rtl:divide-x-reverse">
                  {current.columns.map((c) => (
                    <div key={c.href} className="px-8 first:ps-0 last:pe-0">
                      <LocaleLink href={c.href} onClick={() => setOpen(null)} className="group flex gap-4">
                        <Icon name={c.icon} className="mt-1 size-7 shrink-0 text-kgm-gold-muted" />
                        <span><span className="block font-editorial text-2xl font-medium group-hover:text-kgm-gold-ink">{c.title}</span><span className="mt-1 block text-[0.9375rem] text-muted">{c.text}</span></span>
                      </LocaleLink>
                      <ul className="mt-5 grid grid-cols-2 gap-x-4 ps-11">{c.links.map(([h, l]) => <li key={h}><LocaleLink href={h} onClick={() => setOpen(null)} className="block border-t border-[#e6dccb] py-2.5 text-[0.9375rem] font-medium hover:text-kgm-gold-ink hover:underline hover:underline-offset-4">{l}</LocaleLink></li>)}</ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-[1fr_19rem] gap-10">
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                    {current.items!.map((i) => (
                      <li key={i.href}><LocaleLink href={i.href} onClick={() => setOpen(null)} className="group flex gap-4 rounded-panel p-3 hover:bg-canvas">
                        <span className="mt-0.5 text-kgm-emerald"><Icon name={i.icon} className="size-6" /></span>
                        <span><span className="block font-semibold group-hover:text-kgm-emerald">{i.label}</span><span className="mt-0.5 block text-sm text-muted">{i.text}</span></span>
                      </LocaleLink></li>
                    ))}
                  </ul>
                  <LocaleLink href={current.feature!.href} onClick={() => setOpen(null)} className="on-dark relative isolate flex flex-col justify-end overflow-hidden rounded-panel bg-kgm-emerald-950 p-6 text-white hover:bg-kgm-emerald">
                    <ArewaGeometricGrid opacity={0.05} />
                    <span className="font-display text-xl font-semibold">{current.feature!.label}</span><span className="mt-1 text-sm text-emerald-50">{current.feature!.text}</span>
                  </LocaleLink>
                </div>
              )}
            </m.div>
          )}
        </div>
      ))}

      <AnimatePresence>
        {mobile && (
          <m.div id="mobile-menu" key="mobile" initial={{ opacity: 0, x: locale === "ar" ? -24 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="absolute inset-x-0 top-full h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain bg-white lg:hidden">
            <ul className="wrap divide-y divide-line py-4">
              {entries.map((e) => (
                <li key={e.label} className="py-3">
                  {e.menu ? <span className="block py-1 font-display text-lg font-semibold">{e.label}</span> : <LocaleLink href={e.href} className="block py-1 font-display text-lg font-semibold">{e.label}</LocaleLink>}
                  {e.menu && <ul className="mt-1">{[...(e.menu.items ?? []), ...(e.menu.feature ? [{ ...e.menu.feature, icon: "library" }] : []), ...(e.menu.columns ?? []).map((c) => ({ href: c.href, label: c.title, icon: c.icon })), ...(e.menu.columns?.[1].links.slice(3) ?? []).map(([href, label]) => ({ href, label, icon: href.endsWith("advisors") ? "users" : "chart" }))].map((i) => <li key={i.href}><LocaleLink href={i.href} onClick={() => setMobile(false)} className="flex items-center gap-3 py-2.5 text-muted"><Icon name={i.icon} className={`size-5 ${e.menu!.columns ? "text-kgm-gold-muted" : "text-kgm-emerald"}`} />{i.label}</LocaleLink></li>)}</ul>}
                </li>
              ))}
              <li className="py-5"><PartnerButton className="btn btn-primary w-full" onOpen={() => setMobile(false)}>{t("Partner With Us")}</PartnerButton></li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
