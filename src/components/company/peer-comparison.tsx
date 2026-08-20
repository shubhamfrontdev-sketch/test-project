import type { PeerComparisonEntry } from "@/types/company";

type PeerComparisonProps = { peers: PeerComparisonEntry[] };

export function PeerComparison({ peers }: PeerComparisonProps) {
  if (peers.length === 0) return null;
  return <section className="rounded-lg border border-slate-200 bg-white" aria-labelledby="peer-comparison"><div className="border-b border-slate-200 px-5 py-4"><h2 className="font-semibold text-slate-950" id="peer-comparison">Peer comparison</h2><p className="mt-1 text-sm text-slate-500">IT services peers · mock data</p></div><div className="overflow-x-auto"><table className="w-full min-w-150 text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="px-5 py-3 font-medium">Company</th><th className="px-5 py-3 text-right font-medium">Market cap (₹ Cr)</th><th className="px-5 py-3 text-right font-medium">ROCE</th><th className="px-5 py-3 text-right font-medium">Net margin</th></tr></thead><tbody className="divide-y divide-slate-100">{peers.map((peer) => <tr key={peer.symbol}><th className="px-5 py-3 font-medium text-slate-950">{peer.companyName}<span className="ml-2 text-xs font-normal text-slate-500">{peer.symbol}</span></th><td className="px-5 py-3 text-right tabular-nums">{new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(peer.marketCapitalization)}</td><td className="px-5 py-3 text-right tabular-nums">{peer.roce.toFixed(1)}%</td><td className="px-5 py-3 text-right tabular-nums">{peer.netProfitMargin.toFixed(1)}%</td></tr>)}</tbody></table></div></section>;
}
