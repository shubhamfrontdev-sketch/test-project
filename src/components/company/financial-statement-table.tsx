import type { FinancialStatement } from "@/types/financial";

export type StatementMetricDescriptor<TMetric extends string> = { key: TMetric; label: string };

type FinancialStatementTableProps<TMetric extends string> = {
  metrics: readonly StatementMetricDescriptor<TMetric>[];
  statement: FinancialStatement<TMetric>;
  title: string;
};

function periodLabel(endDate: string, periodType: "annual" | "quarterly"): string {
  const date = new Date(endDate);
  return periodType === "annual" ? `FY ${date.getUTCFullYear()}` : new Intl.DateTimeFormat("en-IN", { month: "short", year: "2-digit", timeZone: "UTC" }).format(date);
}

export function FinancialStatementTable<TMetric extends string>({ metrics, statement, title }: FinancialStatementTableProps<TMetric>) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white" aria-labelledby={`${title}-heading`}>
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-semibold text-slate-950" id={`${title}-heading`}>{title}</h2>
        <p className="mt-1 text-sm text-slate-500">Consolidated · Reported · ₹ Crore</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-150 text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr><th className="px-5 py-3 font-medium">Metric</th>{statement.periods.map((period) => <th className="px-5 py-3 text-right font-medium" key={period.endDate}>{periodLabel(period.endDate, period.periodType)}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {metrics.map((metric) => <tr key={metric.key}><th className="whitespace-nowrap px-5 py-3 font-medium text-slate-950">{metric.label}</th>{statement.periods.map((period) => {
              const record = statement.records.find((item) => item.metric === metric.key && item.period.endDate === period.endDate);
              return <td className="px-5 py-3 text-right tabular-nums" key={period.endDate}>{record ? new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(record.value) : "—"}</td>;
            })}</tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
