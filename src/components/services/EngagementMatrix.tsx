import { Icon } from "@/components/shared/Icon";
import { ENGAGEMENT_MODELS } from "@/data/services-and-isic";
import type { i18nFor } from "@/i18n/server";

export function EngagementMatrix({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  return (
    <div className="panel overflow-hidden">
      <table className="w-full text-start max-lg:block">
        <thead className="border-b border-line bg-canvas text-sm max-lg:sr-only"><tr>{["Model", "What you get", "Best for", "Commercial basis"].map((h) => <th key={h} scope="col" className="px-6 py-4 text-start font-semibold">{t(h)}</th>)}</tr></thead>
        <tbody className="divide-y divide-line max-lg:block">
          {tr(ENGAGEMENT_MODELS).map((e) => (
            <tr key={e.title} className="align-top max-lg:block max-lg:p-6">
              <th scope="row" className="w-1/4 px-6 py-6 text-start font-display text-lg font-semibold max-lg:block max-lg:w-auto max-lg:p-0"><span className="flex gap-3"><Icon name={e.icon} className="mt-0.5 size-6 shrink-0 text-kgm-emerald" />{e.title}</span></th>
              <td className="px-6 py-6 text-muted max-lg:mt-2 max-lg:block max-lg:p-0">{e.text}</td>
              <td className="px-6 py-6 max-lg:mt-3 max-lg:block max-lg:p-0">{e.bestFor}</td>
              <td className="px-6 py-6 font-medium text-kgm-emerald max-lg:mt-1 max-lg:block max-lg:p-0">{e.commercial}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
