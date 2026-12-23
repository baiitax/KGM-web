export function CulturalValuesGrid({ items }: { items: { ar: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-panel border border-kgm-gold/25 bg-kgm-gold/25 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((v) => (
        <li key={v.ar} className="bg-white p-7 md:p-8">
          <span lang="ar" dir="rtl" className="block font-arabic text-4xl font-medium leading-normal text-kgm-gold-muted">{v.ar}</span>
          <h3 className="mt-4 text-lg">{v.title}</h3><p className="mt-2 text-muted">{v.text}</p>
        </li>
      ))}
    </ul>
  );
}
