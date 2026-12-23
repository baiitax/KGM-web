"use client";
import { useI18n } from "@/i18n/client";
import type { ExtraField } from "./EnquiryForm";

export type PathwayId = "tender" | "fintech" | "saudi" | "property";
export const PATHWAY_IDS: PathwayId[] = ["tender", "fintech", "saudi", "property"];
export interface Pathway { label: string; intro: string; icon: string; badges?: string[]; note?: string; submit: string; messageLabel: string; file?: boolean; extras: ExtraField[] }

/** The four reception pathways. Shared by the drawer and the contact page. */
export function usePathways(): Record<PathwayId, Pathway> {
  const { t } = useI18n();
  return {
    tender: { label: t("Government or Multilateral Tender"), icon: "landmark", intro: t("For ministries, agencies and development partners running a procurement."), badges: ["RC 1539036", "BPP", "SCUML", "NCC CL/S&I/222/23"], submit: t("Send tender enquiry"), messageLabel: t("Scope of the tender"), file: true,
      extras: [{ name: "reference_no", label: t("Tender reference") }, { name: "deadline", label: t("Submission deadline"), type: "date" }] },
    fintech: { label: t("Enterprise and FinTech Scoping"), icon: "workflow", intro: t("For digital platforms, payments, revenue collection and managed services."), submit: t("Start scoping"), messageLabel: t("What you need built or run"),
      extras: [{ name: "ecosystem", label: t("Which part of the group fits?"), chips: true, options: [t("BellBank agency banking"), t("TSAT connectivity"), t("Hard Bell construction"), t("Revenue Systems")] }, { name: "timeline", label: t("Timeline"), options: [t("Within 1 month"), t("1 to 3 months"), t("3 to 6 months"), t("Exploring")] }] },
    saudi: { label: t("Makkah Majlis Session"), icon: "coffee", intro: t("Sit down with the Saudi desk to plan your company setup. The desk works Sunday to Thursday, 09:00 to 18:00 AST."), note: t("Only Muslims may enter Makkah. All other guests are welcome to a virtual session."), submit: t("Request a session"), messageLabel: t("What you would like to discuss"),
      extras: [{ name: "format", label: t("How would you like to meet?"), chips: true, options: [t("In person over gahwa, Al-Nuzha"), t("Virtual, in Arabic"), t("Virtual, in English"), t("Virtual, in French")] }, { name: "preferred_date", label: t("Preferred date"), type: "date" }, { name: "activity", label: t("Business activity") }, { name: "nationality", label: t("Shareholder nationality") }] },
    property: { label: t("Al-Aqar Private Advisory"), icon: "building", intro: t("For buyers, tenants, investors and owners of Saudi property."), submit: t("Request advisory"), messageLabel: t("Your brief"),
      extras: [{ name: "objective", label: t("What do you need?"), chips: true, options: [t("Acquisition"), t("Yield modelling"), t("Listing a property"), t("Renting")] }, { name: "city", label: t("City"), chips: true, options: [t("Riyadh"), t("Jeddah"), t("Makkah"), t("Khobar"), t("Diriyah"), t("NEOM")] }] },
  };
}
