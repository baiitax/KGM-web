"use client";
import Image from "next/image";
import { useState } from "react";
import { LuCheck, LuPlus } from "react-icons/lu";
import { Icon } from "@/components/shared/Icon";

export function SixPillarsAccordion({ pillars }: { pillars: { icon: string; image: string; title: string; text: string; items: string[] }[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div className="border-t border-line">
        {pillars.map((p, i) => (
          <div key={p.title} className="border-b border-line">
            <h3 className="tracking-normal"><button type="button" aria-expanded={on === i} aria-controls={`pillar-${i}`} onClick={() => setOn(on === i ? -1 : i)} className="flex w-full items-center gap-4 py-5 text-start text-lg font-semibold hover:text-kgm-emerald md:text-xl">
              <Icon name={p.icon} className="size-6 shrink-0 text-kgm-gold-muted" /><span className="flex-1">{p.title}</span><LuPlus aria-hidden="true" className={`size-5 shrink-0 transition-transform ${on === i ? "rotate-45" : ""}`} />
            </button></h3>
            <div id={`pillar-${i}`} hidden={on !== i} className="pb-7 ps-10"><p className="text-muted">{p.text}</p><ul className="mt-4 space-y-2.5">{p.items.map((x) => <li key={x} className="flex gap-2.5"><LuCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-emerald" />{x}</li>)}</ul></div>
          </div>
        ))}
      </div>
      <div className="relative hidden min-h-96 overflow-hidden rounded-panel lg:block">
        {pillars.map((p, i) => <Image key={p.title} src={p.image} alt="" fill sizes="40vw" className={`object-cover transition-opacity duration-500 ${i === Math.max(on, 0) ? "opacity-100" : "opacity-0"}`} />)}
      </div>
    </div>
  );
}
