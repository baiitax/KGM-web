import { SectionHead } from "@/components/shared/Section";
import { OFFICES } from "@/data/company";
import { HUBS } from "@/data/corridor";
import type { i18nFor } from "@/i18n/server";
import { ArewaGeometricGrid } from "./ArewaGeometricGrid";
import { CorridorMap } from "./CorridorMap";

export function CorridorMapSection({ i18n: { t, tr } }: { i18n: ReturnType<typeof i18nFor> }) {
  const offices = tr(OFFICES);
  return (
    <section id="corridor" className="on-dark relative isolate overflow-hidden bg-kgm-obsidian text-white">
      <ArewaGeometricGrid opacity={0.03} />
      <div className="wrap section">
        <SectionHead dark title={t("The Kano–Abuja–Makkah corridor")} intro={t("Four desks across two countries. Choose one to see what it does, what it has delivered and whether it is open now.")} />
        <CorridorMap hubs={tr(HUBS).map((h) => ({ ...h, offices: offices.filter((o) => h.officeIds.includes(o.id)) }))} />
      </div>
    </section>
  );
}
