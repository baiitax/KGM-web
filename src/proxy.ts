import { NextResponse, type NextRequest } from "next/server";
import { LOCALES, isLocale } from "./i18n/config";

function preferred(req: NextRequest) {
  const saved = req.cookies.get("NEXT_LOCALE")?.value;
  if (saved && isLocale(saved)) return saved;
  const accepted = (req.headers.get("accept-language") ?? "").split(",").map((p) => p.trim().slice(0, 2).toLowerCase());
  return accepted.find(isLocale) ?? "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${preferred(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
