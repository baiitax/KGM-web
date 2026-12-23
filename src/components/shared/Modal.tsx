"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { LuX } from "react-icons/lu";
import { useI18n } from "@/i18n/client";

/** Native <dialog>: focus trap, Escape and inert background come from the browser. */
export function Modal({ open, onClose, title, children, footer, side = "center", width, bare }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; side?: "center" | "end"; width?: string; bare?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const { t } = useI18n();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={id} className={side === "end" ? "drawer" : "modal"} style={width ? ({ "--w": width } as React.CSSProperties) : undefined}
      onClose={(e) => { if (e.target === e.currentTarget) onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <>
          <div className={bare ? "sr-only" : "flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-7"}>
            <h2 id={id} className="text-lg">{title}</h2>
            {!bare && <button type="button" onClick={onClose} aria-label={t("Close")} className="-me-2 grid size-10 place-items-center rounded-control hover:bg-slate-100"><LuX aria-hidden="true" className="size-5" /></button>}
          </div>
          <div className={bare ? "flex min-h-0 flex-1 flex-col" : "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 md:px-7"}>{children}</div>
          {footer && <div className="border-t border-line bg-canvas px-5 py-4 md:px-7">{footer}</div>}
        </>
      )}
    </dialog>
  );
}
