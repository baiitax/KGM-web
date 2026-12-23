"use client";
import { usePathname } from "next/navigation";
import { isSaudiPath } from "@/lib/corridor";

/** Sets the surface palette for the route. */
export function CorridorScope({ children }: { children: React.ReactNode }) {
  return <div data-corridor={isSaudiPath(usePathname()) ? "saudi" : "nigeria"}>{children}</div>;
}
