import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_FILE = 4 * 1024 * 1024;

/** Validates and forwards enquiries. Returns 503 when no delivery endpoint is configured so the UI never claims a false success. */
export async function POST(req: Request) {
  let data: Record<string, unknown>;
  let file: File | null = null;
  try {
    if (req.headers.get("content-type")?.startsWith("multipart/form-data")) {
      if (Number(req.headers.get("content-length") ?? 0) > MAX_FILE + 50_000) return NextResponse.json({ error: "too_large" }, { status: 413 });
      const form = await req.formData();
      const f = form.get("attachment");
      if (f instanceof File && f.size) file = f;
      if (file && (file.size > MAX_FILE || !/\.(pdf|docx?|xlsx?|zip)$/i.test(file.name))) return NextResponse.json({ error: "invalid_file" }, { status: 422 });
      data = Object.fromEntries([...form].filter(([, v]) => typeof v === "string"));
    } else {
      const raw = await req.text();
      if (raw.length > 10_000) return NextResponse.json({ error: "too_large" }, { status: 413 });
      data = JSON.parse(raw);
    }
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (data.website) return NextResponse.json({ ok: true, ref: "" }); // honeypot
  const fields = Object.fromEntries(Object.entries(data).filter(([, v]) => typeof v === "string" && v).slice(0, 25).map(([k, v]) => [k.slice(0, 60), (v as string).slice(0, 4000)]));
  if (!EMAIL.test(fields.email ?? "")) return NextResponse.json({ error: "invalid_email" }, { status: 422 });
  if (fields.kind !== "newsletter" && ((fields.name ?? "").trim().length < 2 || (fields.message ?? "").trim().length < 10)) return NextResponse.json({ error: "incomplete" }, { status: 422 });

  const endpoint = process.env.ENQUIRY_ENDPOINT;
  if (!endpoint) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const now = new Date();
  const ref = `KGM-${now.toISOString().slice(0, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
  const payload: Record<string, string> = { ...fields, reference: ref, _subject: `[${ref}] ${fields.type ?? fields.kind ?? "Website enquiry"}` };
  let body: BodyInit = JSON.stringify(payload);
  if (file) {
    body = new FormData();
    for (const [k, v] of Object.entries(payload)) body.append(k, v);
    body.append("attachment", file, file.name);
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST", signal: AbortSignal.timeout(file ? 25_000 : 10_000),
      headers: { ...(file ? {} : { "Content-Type": "application/json" }), Accept: "application/json", Referer: "https://kgmlimited.com/contact", Origin: "https://kgmlimited.com" },
      body,
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true, ref });
  } catch (e) {
    console.error("enquiry delivery failed", e);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
