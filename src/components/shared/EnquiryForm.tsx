"use client";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { LuCheck, LuMail } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import { useI18n } from "@/i18n/client";
import { mail, wa } from "@/lib/format";

export interface ExtraField { name: string; label: string; options?: string[]; type?: string; chips?: boolean }
const MAX_FILE = 4 * 1024 * 1024;
const FILE_TYPES = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".zip"];
type State = { kind: "idle" | "sending" } | { kind: "sent"; ref: string } | { kind: "handoff"; text: string; file?: string };

/** Shared intake form. If the server cannot deliver, it says so and hands the message to WhatsApp or email. */
export function EnquiryForm({ type, extras = [], messageLabel, submitLabel, defaultMessage = "", before, file }: { type: string; extras?: ExtraField[]; messageLabel?: string; submitLabel?: string; defaultMessage?: string; before?: ReactNode; file?: boolean }) {
  const { t } = useI18n();
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  const result = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.kind === "sent" || state.kind === "handoff") { result.current?.focus({ preventScroll: true }); result.current?.scrollIntoView({ block: "center" }); } }, [state.kind]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].filter(([, v]) => typeof v === "string").map(([k, v]) => [k, String(v).trim()]));
    const doc = form.querySelector<HTMLInputElement>("[name=attachment]")?.files?.[0];
    const err: Record<string, string> = {};
    if (data.name.length < 2) err.name = t("Please enter your name (at least 2 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) err.email = t("Please enter a valid email address.");
    if (data.phone && !/^[+\d][\d\s()-]{6,}$/.test(data.phone)) err.phone = t("Please enter a valid phone number.");
    if (data.message.length < 10) err.message = t("Please enter a message (at least 10 characters).");
    if (doc && !FILE_TYPES.some((x) => doc.name.toLowerCase().endsWith(x))) err.attachment = t("Please attach a PDF, Word, Excel or ZIP file.");
    else if (doc && doc.size > MAX_FILE) err.attachment = t("That file is over 4 MB. Please send it by email instead.");
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState({ kind: "sending" });
    try {
      const payload = { kind: "enquiry", type, ...data };
      let init: RequestInit = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) };
      if (doc) {
        const body = new FormData();
        Object.entries(payload).forEach(([k, v]) => body.append(k, v));
        body.append("attachment", doc);
        init = { method: "POST", body };
      }
      const res = await fetch("/api/enquiry", init);
      const json = (await res.json()) as { ok?: boolean; ref?: string };
      if (res.ok && json.ok) return setState({ kind: "sent", ref: json.ref ?? "" });
    } catch { /* fall through to handoff */ }
    const lines = [`${t("Name")}: ${data.name}`, data.organisation && `${t("Organisation")}: ${data.organisation}`, `${t("Email")}: ${data.email}`, data.phone && `${t("Phone")}: ${data.phone}`, ...extras.map((x) => data[x.name] && `${x.label}: ${data[x.name]}`), "", data.message];
    setState({ kind: "handoff", text: `${type}\n\n${lines.filter((l) => l !== undefined && l !== null).join("\n")}`, file: doc?.name });
  };

  if (state.kind === "sent")
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-panel border border-kgm-emerald/25 bg-kgm-emerald-tint p-7">
        <LuCheck aria-hidden="true" className="size-7 text-kgm-emerald" />
        <h3 className="mt-3 text-xl">{t("Enquiry sent")}</h3>
        <p className="mt-2 text-muted">{t("Our team will respond within 24 hours.")}</p>
        {state.ref && <p className="mt-3">{t("Your reference")}: <strong className="num" dir="ltr">{state.ref}</strong></p>}
        <button type="button" className="btn btn-line mt-5" onClick={() => setState({ kind: "idle" })}>{t("Send another message")}</button>
      </div>
    );
  if (state.kind === "handoff")
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-panel border border-kgm-gold/50 bg-kgm-gold-tint p-7">
        <h3 className="text-xl">{t("One more step to send this")}</h3>
        <p className="mt-2 text-muted">{t("Your enquiry has not been sent yet. Choose how to send it and your message will be filled in for you.")}</p>
        {state.file && <p className="mt-2 font-medium">{t("Files cannot be carried over. Please attach {name} to your message yourself.", { name: state.file })}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={wa(state.text)} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" className="size-5" />{t("Send via WhatsApp")}</a>
          <a className="btn btn-line" href={mail(type, state.text)}><LuMail aria-hidden="true" className="size-5" />{t("Send by email")}</a>
        </div>
        <button type="button" className="link mt-5 text-sm" onClick={() => setState({ kind: "idle" })}>{t("Start again")}</button>
      </div>
    );

  const field = (name: string, label: string, opts: { type?: string; required?: boolean; auto?: string } = {}) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="mb-1.5 block text-sm font-semibold">{label}{!opts.required && <span className="font-normal text-muted"> ({t("optional")})</span>}</label>
      <input id={`${id}-${name}`} name={name} type={opts.type ?? "text"} autoComplete={opts.auto} aria-required={opts.required} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${id}-${name}-e` : undefined} dir={opts.type === "email" || opts.type === "tel" ? "ltr" : undefined} className="field rtl:text-end" />
      {errors[name] && <p id={`${id}-${name}-e`} className="mt-1.5 text-sm text-red-700">{errors[name]}</p>}
    </div>
  );
  return (
    <form noValidate onSubmit={submit} className="grid gap-5">
      {before}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", t("Full Name"), { required: true, auto: "name" })}
        {field("organisation", t("Organisation"), { auto: "organization" })}
        {field("email", t("Email"), { type: "email", required: true, auto: "email" })}
        {field("phone", t("Phone"), { type: "tel", auto: "tel" })}
        {extras.map((x) => x.chips ? (
          <fieldset key={x.name} className="sm:col-span-2">
            <legend className="mb-2 text-sm font-semibold">{x.label}<span className="font-normal text-muted"> ({t("optional")})</span></legend>
            <div className="flex flex-wrap gap-2">{x.options!.map((o) => <label key={o} className="inline-flex min-h-10 cursor-pointer items-center rounded-control border border-slate-400 bg-white px-3.5 text-[0.9375rem] font-medium hover:border-ink has-checked:border-kgm-emerald has-checked:bg-kgm-emerald has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-kgm-emerald-hover"><input type="radio" name={x.name} value={o} className="sr-only" />{o}</label>)}</div>
          </fieldset>
        ) : (
          <div key={x.name}>
            <label htmlFor={`${id}-${x.name}`} className="mb-1.5 block text-sm font-semibold">{x.label}<span className="font-normal text-muted"> ({t("optional")})</span></label>
            {x.options ? (
              <select id={`${id}-${x.name}`} name={x.name} className="field" defaultValue=""><option value="">{t("Select")}</option>{x.options.map((o) => <option key={o}>{o}</option>)}</select>
            ) : <input id={`${id}-${x.name}`} name={x.name} type={x.type ?? "text"} className="field" />}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-semibold">{messageLabel ?? t("Message")}</label>
        <textarea id={`${id}-message`} name="message" rows={5} maxLength={2000} defaultValue={defaultMessage} aria-required aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id}-message-e` : undefined} className="field" />
        {errors.message && <p id={`${id}-message-e`} className="mt-1.5 text-sm text-red-700">{errors.message}</p>}
      </div>
      {file && (
        <div>
          <label htmlFor={`${id}-file`} className="mb-1.5 block text-sm font-semibold">{t("Attach the RFP")}<span className="font-normal text-muted"> ({t("optional")})</span></label>
          <input id={`${id}-file`} name="attachment" type="file" accept={FILE_TYPES.join(",")} aria-invalid={!!errors.attachment} aria-describedby={`${id}-file-h`} className="field file:me-3 file:rounded file:border-0 file:bg-slate-200 file:px-3 file:py-1 file:font-semibold" />
          <p id={`${id}-file-h`} className={`mt-1.5 text-sm ${errors.attachment ? "text-red-700" : "text-muted"}`}>{errors.attachment ?? t("PDF, Word, Excel or ZIP, up to 4 MB")}</p>
        </div>
      )}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute size-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.kind === "sending"} className="btn btn-primary">{state.kind === "sending" ? t("Sending your message...") : submitLabel ?? t("Send Enquiry")}</button>
        <p className="text-sm text-muted">{t("Response within 24 hours")}</p>
      </div>
    </form>
  );
}

export function NewsletterForm() {
  const { t } = useI18n();
  const id = useId();
  const [state, setState] = useState<"idle" | "bad" | "sending" | "ok" | "manual">("idle");
  const [email, setEmail] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("bad");
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "newsletter", email }) });
      setState(r.ok ? "ok" : "manual");
    } catch { setState("manual"); }
  };
  return (
    <form noValidate onSubmit={submit}>
      <label htmlFor={id} className="font-semibold text-white">{t("Market Briefing")}</label>
      <p className="mt-1 text-sm text-slate-300">{t("Monthly Saudi property and market intelligence to your inbox.")}</p>
      <div className="mt-3 flex gap-2">
        <input id={id} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" dir="ltr" placeholder="name@company.com" aria-invalid={state === "bad"} className="min-h-11 w-full min-w-0 rounded-control border border-white/25 bg-white/5 px-3.5 text-white placeholder:text-slate-400 rtl:text-end" />
        <button className="btn btn-gold btn-sm shrink-0" disabled={state === "sending"}>{t("Subscribe")}</button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-kgm-gold">
        {state === "bad" && t("Please enter a valid email address.")}
        {state === "ok" && t("Thank you. You are on the list.")}
        {state === "manual" && <a className="underline underline-offset-4" href={mail("Market Briefing", `${t("Please add me to the market briefing list")}: ${email}`)}>{t("Online sign-up is unavailable. Email us to join the list.")}</a>}
      </p>
    </form>
  );
}
