"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { AnimatePresence, m } from "motion/react";
import { LocaleLink, useI18n } from "@/i18n/client";
import { Icon } from "@/components/shared/Icon";
import { openPalette } from "./CommandPalette";

interface Item { href: string; label: string; text: string; icon: string }
interface Entry { href: string; label: string; menu?: { id: string; items: Item[]; feature: { href: string; label: string; text: string } } }

export function MegaNavbar({ entries }: { entries: Entry[] }) {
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

  const active = (href: string, menu?: Entry["menu"]) => (href === "/" ? path === "/" : path.startsWith(href) || !!menu?.items.some((i) => path.startsWith(i.href.split("#")[0])));
  const linkCls = (on: boolean) => `flex h-full items-center gap-1 px-3 text-[0.9375rem] font-semibold border-b-2 border-t-2 border-t-transparent -outline-offset-4 ${on ? "border-b-kgm-emerald text-kgm-emerald" : "border-b-transparent hover:text-kgm-emerald"}`;
  const current = entries.find((e) => e.menu?.id === open)?.menu;

  return (
    <nav ref={nav} aria-label={t("Main navigation")} className="relative border-b border-line bg-white/85 backdrop-blur-md" onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(null); }}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <LocaleLink href="/" className="shrink-0" aria-label={`KGM. ${t("Home")}`}><Image src="/images/logo.png" alt="Kurra Greenfield Merchants Limited" width={172} height={95} preload className="h-11 w-auto" /></LocaleLink>
        <ul className="hidden h-full items-stretch lg:flex">
          {entries.map((e) => (
            <li key={e.label} onPointerEnter={(ev) => { if (ev.pointerType === "mouse") setOpen(e.menu?.id ?? null); }}>
              {e.menu ? (
                <button type="button" aria-expanded={open === e.menu.id} aria-controls={`menu-${e.menu.id}`} onClick={() => setOpen(open === e.menu!.id ? null : e.menu!.id)} className={linkCls(active(e.href, e.menu))}>
                  {e.label}<LuChevronDown aria-hidden="true" className={`size-4 transition-transform ${open === e.menu.id ? "rotate-180" : ""}`} />
                </button>
              ) : <LocaleLink href={e.href} aria-current={path === e.href ? "page" : undefined} className={linkCls(active(e.href))}>{e.label}</LocaleLink>}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={openPalette} aria-label={t("Search")} aria-keyshortcuts="Control+K Meta+K" className="flex min-h-10 items-center gap-2 rounded-control border border-line px-3 text-sm text-muted hover:border-slate-400">
            <LuSearch aria-hidden="true" className="size-4" /><kbd dir="ltr" className="hidden font-sans xl:inline">Ctrl K</kbd>
          </button>
          <LocaleLink href="/contact" className="btn btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex">{t("Partner With Us")}</LocaleLink>
          <button type="button" className="grid size-10 place-items-center rounded-control border border-line lg:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? t("Close menu") : t("Open menu")} onClick={() => setMobile(!mobile)}>{mobile ? <LuX className="size-5" aria-hidden="true" /> : <LuMenu className="size-5" aria-hidden="true" />}</button>
        </div>
      </div>

      {entries.filter((e) => e.menu).map((e) => (
        <div key={e.menu!.id} id={`menu-${e.menu!.id}`} hidden={open !== e.menu!.id} className="absolute inset-x-0 top-full hidden border-b border-line bg-white lg:not-[[hidden]]:block">
          {current?.id === e.menu!.id && (
            <m.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="wrap grid grid-cols-[1fr_19rem] gap-10 py-8">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                {e.menu!.items.map((i) => (
                  <li key={i.href}><LocaleLink href={i.href} onClick={() => setOpen(null)} className="group flex gap-4 rounded-panel p-3 hover:bg-canvas">
                    <span className="mt-0.5 text-kgm-emerald"><Icon name={i.icon} className="size-6" /></span>
                    <span><span className="block font-semibold group-hover:text-kgm-emerald">{i.label}</span><span className="mt-0.5 block text-sm text-muted">{i.text}</span></span>
                  </LocaleLink></li>
                ))}
              </ul>
              <LocaleLink href={e.menu!.feature.href} onClick={() => setOpen(null)} className={`on-dark flex flex-col justify-end rounded-panel p-6 text-white ${e.menu!.id === "saudi" ? "girih bg-kgm-obsidian" : "bg-kgm-emerald"}`}>
                <span className="font-display text-lg font-semibold">{e.menu!.feature.label}</span><span className="mt-1 text-sm text-slate-200">{e.menu!.feature.text}</span>
              </LocaleLink>
            </m.div>
          )}
        </div>
      ))}

      <AnimatePresence>
        {mobile && (
          <m.div id="mobile-menu" key="mobile" initial={{ opacity: 0, x: locale === "ar" ? -24 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 40 }} className="absolute inset-x-0 top-full h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain bg-white lg:hidden">
            <ul className="wrap divide-y divide-line py-4">
              {entries.map((e) => (
                <li key={e.label} className="py-3">
                  {e.menu ? <span className="block py-1 font-display text-lg font-semibold">{e.label}</span> : <LocaleLink href={e.href} className="block py-1 font-display text-lg font-semibold">{e.label}</LocaleLink>}
                  {e.menu && <ul className="mt-1">{e.menu.items.map((i) => <li key={i.href}><LocaleLink href={i.href} onClick={() => setMobile(false)} className="flex items-center gap-3 py-2.5 text-muted"><Icon name={i.icon} className="size-5 text-kgm-emerald" />{i.label}</LocaleLink></li>)}</ul>}
                </li>
              ))}
              <li className="py-5"><LocaleLink href="/contact" className="btn btn-primary w-full">{t("Partner With Us")}</LocaleLink></li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
