"use client";
import { useState } from "react";
import { m } from "motion/react";
import { useI18n } from "@/i18n/client";

export function InvestorJourneyStepper({ steps }: { steps: { title: string; text: string }[] }) {
  const { t } = useI18n();
  const [on, setOn] = useState(0);
  return (
    <div>
      <ol className="hidden lg:grid lg:grid-cols-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className={`absolute inset-x-0 top-[1.375rem] h-px ${i < on ? "bg-kgm-gold" : "bg-white/20"} ${i === steps.length - 1 ? "hidden" : ""}`} />
            <button type="button" aria-current={on === i ? "step" : undefined} onClick={() => setOn(i)} className="relative block pe-4 text-start">
              <span className={`num grid size-11 place-items-center rounded-full border font-semibold transition-colors ${i <= on ? "border-kgm-gold bg-kgm-gold text-kgm-obsidian" : "border-white/30 bg-kgm-obsidian text-slate-200"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`mt-4 block font-display font-semibold leading-snug ${on === i ? "text-white" : "text-slate-300 hover:text-white"}`}>{s.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-10 hidden min-h-32 items-start justify-between gap-10 border-t border-white/15 pt-8 lg:flex" aria-live="polite">
        <m.p key={on} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl font-editorial text-3xl leading-snug">{steps[on].text}</m.p>
        {on < steps.length - 1 && <button type="button" onClick={() => setOn(on + 1)} className="btn btn-ghost shrink-0">{t("Next step")}</button>}
      </div>
      <ol className="space-y-7 lg:hidden">{steps.map((s, i) => <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-4"><span className="num grid size-11 place-items-center rounded-full border border-kgm-gold font-semibold text-kgm-gold">{String(i + 1).padStart(2, "0")}</span><div><h3 className="text-lg">{s.title}</h3><p className="mt-1 text-slate-300">{s.text}</p></div></li>)}</ol>
    </div>
  );
}
