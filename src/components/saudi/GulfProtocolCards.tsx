import Image from "next/image";
import { Icon } from "@/components/shared/Icon";
export function GulfProtocolCards({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-panel lg:aspect-[4/5]"><Image src="/images/saudi/culture.jpg" alt="" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" /></div>
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">{items.map((e) => <li key={e.title}><Icon name={e.icon} className="size-7 text-kgm-gold-muted" /><h3 className="mt-4 text-xl">{e.title}</h3><p className="mt-2 text-muted">{e.text}</p></li>)}</ul>
    </div>
  );
}
