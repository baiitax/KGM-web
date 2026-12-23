"use client";
import { useState } from "react";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Modal } from "@/components/shared/Modal";
import { useI18n } from "@/i18n/client";

export function ListPropertyDrawer({ types, cities }: { types: string[]; cities: string[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn btn-gold" onClick={() => setOpen(true)}>{t("Request Property Valuation")}</button>
      <Modal open={open} onClose={() => setOpen(false)} title={t("List or value your property")} side="end" width="42rem">
        <div className="text-ink"><p className="mb-6 text-muted">{t("Your exact address is never shown publicly without your consent.")}</p>
        <EnquiryForm type={t("Property valuation request")} submitLabel={t("Request Valuation")} messageLabel={t("Tell us about the property")} extras={[
          { name: "intent", label: t("I want to"), options: [t("Sell"), t("Lease / Rent Out"), t("Value only")] }, { name: "property_type", label: t("Property Type"), options: types }, { name: "city", label: t("City"), options: cities },
          { name: "district", label: t("District / Community") }, { name: "size", label: t("Property Size (m²)") }, { name: "expected_price", label: t("Expected Price (SAR)") },
        ]} /></div>
      </Modal>
    </>
  );
}
