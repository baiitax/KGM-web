"use client";
import type { ReactNode } from "react";
import { LocaleLink } from "@/i18n/client";
import type { PathwayId } from "./pathways";

export const RECEPTION_EVENT = "kgm:reception";
/** Opens the reception drawer. Without JavaScript, or with a modifier key, it is a normal link to the contact page. */
export function PartnerButton({ path, className = "btn btn-gold", children, onOpen }: { path?: PathwayId; className?: string; children: ReactNode; onOpen?: () => void }) {
  return (
    <LocaleLink href={`/contact${path ? `?type=${path}` : ""}`} prefetch={false} aria-haspopup="dialog" className={className}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onOpen?.(); window.dispatchEvent(new CustomEvent(RECEPTION_EVENT, { detail: path ?? null })); }}>
      {children}
    </LocaleLink>
  );
}
