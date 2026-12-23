export interface YieldInput { price: number; rent: number; occ: number; fee: number; costs: number; down: number; rate: number; growth: number; years: number }

/** Percentages are whole numbers (92 = 92%). Financing is interest only. */
export function yieldModel(v: YieldInput) {
  const collected = v.rent * (v.occ / 100);
  const fee = collected * (v.fee / 100);
  const noi = collected - fee - v.costs;
  const deposit = v.price * (v.down / 100);
  const interest = (v.price - deposit) * (v.rate / 100);
  const cash = noi - interest;
  const value = v.price * (1 + v.growth / 100) ** v.years;
  const pct = (a: number, b: number) => (b > 0 ? (a / b) * 100 : 0);
  return { collected, fee, noi, interest, cash, value, gross: pct(v.rent, v.price), net: pct(noi, v.price), coc: pct(cash, deposit), total: value - v.price + cash * v.years };
}
