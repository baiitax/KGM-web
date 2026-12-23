import { LuSquareCheck } from "react-icons/lu";

export function SaudiEntryChecklist({ groups }: { groups: { title: string; items: string[] }[] }) {
  return (
    <ol className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {groups.map((g) => <li key={g.title}><h3 className="border-b border-kgm-gold-muted/40 pb-3 font-editorial text-xl font-medium">{g.title}</h3><ul className="mt-4 space-y-2.5 text-[0.9375rem]">{g.items.map((x) => <li key={x} className="flex gap-2.5"><LuSquareCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-kgm-gold-muted" />{x}</li>)}</ul></li>)}
    </ol>
  );
}
