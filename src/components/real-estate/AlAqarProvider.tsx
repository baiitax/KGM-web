"use client";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Property } from "@/data/saudi-and-realestate";

export interface Filters { mode: "all" | "buy" | "rent" | "invest" | "commercial"; city: string; type: string; max: number; life: string[] }
export const NO_FILTERS: Filters = { mode: "all", city: "", type: "", max: 0, life: [] };
interface Ctx { filters: Filters; setFilters: (f: Filters) => void; compare: Property[]; toggle: (p: Property) => void; clear: () => void; seed: { price: number; rent: number; label: string } | null; analyse: (p: Property) => void }
const C = createContext<Ctx | null>(null);
export const useAlAqar = () => useContext(C)!;
export const jump = (id: string) => document.getElementById(id)?.scrollIntoView();

/** Shared state for search, comparison and the yield calculator. */
export function AlAqarProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [compare, setCompare] = useState<Property[]>([]);
  const [seed, setSeed] = useState<Ctx["seed"]>(null);
  const value = useMemo<Ctx>(() => ({
    filters, setFilters, compare, seed, clear: () => setCompare([]),
    toggle: (p) => setCompare((c) => (c.some((x) => x.id === p.id) ? c.filter((x) => x.id !== p.id) : c.length < 3 ? [...c, p] : c)),
    analyse: (p) => { setSeed({ price: p.price, rent: p.rent ?? 0, label: p.title }); jump("calculator"); },
  }), [filters, compare, seed]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
