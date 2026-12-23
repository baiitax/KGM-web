import { DESKS, type Corridor } from "@/lib/corridor";
import type { T } from "@/i18n/config";

/** Both working weeks on one grid. Shared window: Mon to Thu, 08:00–16:00 WAT, which is 10:00–18:00 AST. */
export function WorkweekGuide({ t }: { t: T }) {
  const days = [t("Sunday"), t("Monday"), t("Tuesday"), t("Wednesday"), t("Thursday"), t("Friday"), t("Saturday")];
  const rows: [Corridor, string, string][] = [["nigeria", t("Nigeria"), "08:00–18:00 WAT"], ["saudi", t("Saudi Arabia"), "09:00–18:00 AST"]];
  const works = (c: Corridor, d: number) => (DESKS[c].days as readonly number[]).includes(d);
  return (
    <div className="panel overflow-x-auto">
      <table className="w-full min-w-[52rem] text-center">
        <thead className="border-b border-line text-sm"><tr><th scope="col" className="px-5 py-4 text-start font-semibold">{t("Desk")}</th>{days.map((d) => <th key={d} scope="col" className="px-2 py-4 font-semibold">{d}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">
          {rows.map(([c, name, hours]) => <tr key={c}><th scope="row" className="px-5 py-5 text-start font-semibold">{name}<bdi dir="ltr" className="num block text-sm font-normal text-muted">{hours}</bdi></th>{days.map((d, i) => <td key={d} className="px-1.5 py-3"><span className={`block rounded-control py-2.5 text-sm font-medium ${works(c, i) ? (c === "saudi" ? "bg-sa-sand-tint text-kgm-gold-ink" : "bg-kgm-emerald-tint text-kgm-emerald") : "text-slate-500"}`}>{works(c, i) ? t("Open") : t("Closed")}</span></td>)}</tr>)}
          <tr><th scope="row" className="px-5 py-5 text-start font-semibold">{t("Both desks")}</th>{days.map((d, i) => { const both = works("nigeria", i) && works("saudi", i); return <td key={d} className="num px-1.5 py-3 text-sm">{both ? <span dir="ltr" className="block rounded-control bg-kgm-emerald px-1 py-1.5 font-medium text-white">08:00–16:00<span className="block text-xs text-emerald-50">WAT</span></span> : <span className="text-slate-500">{t("One desk")}</span>}</td>; })}</tr>
        </tbody>
      </table>
    </div>
  );
}
