"use client";
import Image from "next/image";
import { useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { useI18n } from "@/i18n/client";

export function ClientMarquee({ title, clients }: { title: string; clients: { name: string; logo?: string }[] }) {
  const { t } = useI18n();
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className="wrap flex items-center justify-between gap-4"><h2 className="text-xl">{title}</h2>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? t("Resume scrolling") : t("Pause scrolling")} className="grid size-10 place-items-center rounded-control border border-line text-muted hover:border-slate-400 hover:text-ink motion-reduce:hidden">{paused ? <LuPlay aria-hidden="true" className="flip size-4" /> : <LuPause aria-hidden="true" className="size-4" />}</button>
      </div>
      <div role="group" aria-label={title} tabIndex={0} className="marquee-box mt-7 overflow-hidden border-y border-line" data-paused={paused}>
        <div className="marquee">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex">
              {clients.map((c) => (
                <li key={c.name} className="group grid h-28 w-52 shrink-0 place-items-center border-e border-line px-6 text-center">
                  {c.logo ? <Image src={`/images/clients/${c.logo}.png`} alt={c.name} width={140} height={80} className="max-h-16 w-auto object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
                    : <span className="font-display text-sm font-semibold text-muted transition-colors group-hover:text-kgm-emerald">{c.name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
