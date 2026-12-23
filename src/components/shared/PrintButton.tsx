"use client";
import { LuPrinter } from "react-icons/lu";
export function PrintButton({ label, className = "btn btn-ghost" }: { label: string; className?: string }) {
  return <button type="button" className={className} onClick={() => window.print()}><LuPrinter aria-hidden="true" className="size-5" />{label}</button>;
}
