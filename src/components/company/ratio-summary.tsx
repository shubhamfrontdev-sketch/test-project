import type { RatioMetric, RatioSeries } from "@/types/financial";

const ratioLabels: Record<RatioMetric, string> = {
  "debt-to-equity": "Debt / equity",
  "net-profit-margin": "Net profit margin",
  roce: "ROCE",
  roe: "ROE",
};

const ratioOrder: RatioMetric[] = ["roce", "roe", "net-profit-margin", "debt-to-equity"];

type RatioSummaryProps = {
  ratios: RatioSeries;
};

function formatRatio(metric: RatioMetric, value: number): string {
  return metric === "debt-to-equity" ? value.toFixed(2) : `${value.toFixed(1)}%`;
}

export function RatioSummary({ ratios }: RatioSummaryProps) {
  const latestPeriod = ratios.periods.at(-1);
  if (!latestPeriod) return null;

  return (
    <section aria-labelledby="ratio-summary">
      <div className="flex items-baseline justify-between gap-4"><h2 className="text-lg font-semibold text-slate-950" id="ratio-summary">Key ratios</h2><p className="text-sm text-slate-500">FY {latestPeriod.fiscalYear} · Calculated and reported</p></div>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ratioOrder.map((metric) => {
          const record = ratios.records.find((item) => item.metric === metric && item.period.endDate === latestPeriod.endDate);
          return <div className="rounded-lg border border-slate-200 bg-white p-5" key={metric}><dt className="text-sm text-slate-500">{ratioLabels[metric]}</dt><dd className="mt-2 text-2xl font-semibold text-slate-950">{record ? formatRatio(metric, record.value) : "—"}</dd><dd className="mt-1 text-xs text-slate-500">{record?.dataStatus === "derived" ? "Derived" : "Reported"}</dd></div>;
        })}
      </dl>
    </section>
  );
}
