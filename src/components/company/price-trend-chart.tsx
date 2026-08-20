import type { PriceHistoryPoint } from "@/types/company";

type PriceTrendChartProps = { points: PriceHistoryPoint[] };

export function PriceTrendChart({ points }: PriceTrendChartProps) {
  if (points.length < 2) return null;
  const values = points.map((point) => point.close);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const plotPoints = points.map((point, index) => `${(index / (points.length - 1)) * 100},${44 - ((point.close - min) / range) * 36}`).join(" ");

  return <section className="rounded-lg border border-slate-200 bg-white p-5" aria-labelledby="price-trend"><div className="flex items-baseline justify-between gap-4"><h2 className="font-semibold text-slate-950" id="price-trend">Six-month price trend</h2><p className="text-sm text-slate-500">Mock closing prices · INR</p></div><svg aria-label="Price trend chart" className="mt-5 h-48 w-full" role="img" viewBox="0 0 100 50" preserveAspectRatio="none"><line stroke="#e2e8f0" strokeWidth="0.4" x1="0" x2="100" y1="44" y2="44" /><polyline fill="none" points={plotPoints} stroke="#4f46e5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" vectorEffect="non-scaling-stroke" /></svg><div className="mt-2 flex justify-between text-xs text-slate-500"><span>{new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(points[0].date))}</span><span>₹{new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(min)}–₹{new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(max)}</span><span>{new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(points.at(-1)?.date ?? ""))}</span></div></section>;
}
