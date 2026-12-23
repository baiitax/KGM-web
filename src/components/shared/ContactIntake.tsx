"use client";
import { useEffect, useState } from "react";
import { EnquiryForm, type ExtraField } from "./EnquiryForm";
import { Tabs } from "./Tabs";
import { useI18n } from "@/i18n/client";

export function ContactIntake({ cities }: { cities: string[] }) {
  const { t } = useI18n();
  const [tab, setTab] = useState("tender");
  const forms: Record<string, { label: string; intro: string; extras: ExtraField[] }> = {
    tender: { label: t("Government & Public Sector Tender"), intro: t("For ministries, agencies and development partners running a procurement."), extras: [{ name: "reference_no", label: t("Tender reference") }, { name: "deadline", label: t("Submission deadline"), type: "date" }] },
    fintech: { label: t("Enterprise Digital / FinTech"), intro: t("For digital platforms, payments, revenue collection and managed services."), extras: [{ name: "service", label: t("Service Required"), options: [t("Digital Transformation"), t("Agency Banking"), t("Revenue Collection Systems"), t("IT Infrastructure & Data Centers"), t("General Consultancy")] }, { name: "timeline", label: t("Timeline"), options: [t("Within 1 month"), t("1 to 3 months"), t("3 to 6 months"), t("Exploring")] }] },
    saudi: { label: t("Saudi MISA Business Setup"), intro: t("For investors opening or expanding a company in the Kingdom."), extras: [{ name: "activity", label: t("Business activity") }, { name: "nationality", label: t("Shareholder nationality") }] },
    property: { label: t("Al-Aqar Property Advisory"), intro: t("For buyers, tenants, investors and owners of Saudi property."), extras: [{ name: "intent", label: t("I want to"), options: [t("Buy"), t("Rent"), t("Invest"), t("Sell")] }, { name: "city", label: t("City"), options: cities }] },
  };
  useEffect(() => { const q = new URLSearchParams(window.location.search).get("type"); if (q && ["tender", "fintech", "saudi", "property"].includes(q)) setTab(q); }, []);
  const f = forms[tab];
  return (
    <div className="panel p-5 md:p-9">
      <Tabs wrap idBase="intake" label={t("Enquiry type")} items={Object.entries(forms).map(([id, x]) => ({ id, label: x.label }))} value={tab} onChange={setTab}>
        <p className="mb-6 mt-6 text-muted">{f.intro}</p>
        <EnquiryForm key={tab} type={f.label} extras={f.extras} />
      </Tabs>
    </div>
  );
}
