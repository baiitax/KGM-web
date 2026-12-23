"use client";
import { useEffect, useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { PathwayExtras } from "./ExecutiveReceptionDrawer";
import { PATHWAY_IDS, usePathways, type PathwayId } from "./pathways";
import { Tabs } from "./Tabs";
import { useI18n } from "@/i18n/client";

export function ContactIntake() {
  const { t } = useI18n();
  const paths = usePathways();
  const [tab, setTab] = useState<PathwayId>("tender");
  useEffect(() => { const q = new URLSearchParams(window.location.search).get("type") as PathwayId | null; if (q && PATHWAY_IDS.includes(q)) setTab(q); }, []);
  const p = paths[tab];
  return (
    <div className="panel p-5 md:p-9">
      <Tabs wrap idBase="intake" label={t("Enquiry type")} items={PATHWAY_IDS.map((id) => ({ id, label: paths[id].label }))} value={tab} onChange={(id) => setTab(id as PathwayId)}>
        <p className="mt-6 text-muted">{p.intro}</p>
        <PathwayExtras pathway={p} />
        <div className="mt-6"><EnquiryForm key={tab} type={p.label} extras={p.extras} file={p.file} messageLabel={p.messageLabel} submitLabel={p.submit} /></div>
      </Tabs>
    </div>
  );
}
