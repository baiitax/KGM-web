import { HijaziRawashinLattice } from "@/components/cultural/HijaziRawashinLattice";

export function SaudiValuesCalligraphy({ items }: { items: { ar: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((v) => (
        <li key={v.ar} className="bg-white">
          <div className="relative isolate grid h-40 place-items-center overflow-hidden bg-sa-sand-tint"><HijaziRawashinLattice className="text-kgm-gold-muted" /><span lang="ar" dir="rtl" className="font-calligraphy text-6xl leading-none text-kgm-gold-ink">{v.ar}</span></div>
          <div className="p-7"><h3 className="text-lg">{v.title}</h3><p className="mt-2 text-muted">{v.text}</p></div>
        </li>
      ))}
    </ul>
  );
}
