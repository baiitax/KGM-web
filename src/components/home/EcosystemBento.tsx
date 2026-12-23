import { Icon } from "@/components/shared/Icon";
import { SectionHead } from "@/components/shared/Section";
import { ECOSYSTEM } from "@/data/company";
import type { i18nFor } from "@/i18n/server";

export function EcosystemBento({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  return (
    <section className="wrap section">
      <SectionHead title={t("Our Partners in Excellence")} intro={t("Collaborating with industry leaders to deliver specialized end-to-end solutions.")} />
      <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {tr(ECOSYSTEM).map((e) => (
          <li key={e.name} className="bg-white p-7 md:p-8">
            <Icon name={e.icon} className="size-7 text-kgm-emerald" />
            <h3 className="mt-5 text-xl">{e.name}</h3><p className="text-sm font-medium text-kgm-gold-ink">{e.detail}</p><p className="mt-3 text-muted">{e.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
