import { FinancialStatementTable } from "@/components/company/financial-statement-table";
import { RatioSummary } from "@/components/company/ratio-summary";
import type { CompanyFinancials } from "@/types/financial";

const profitLossMetrics = [{ key: "revenue", label: "Revenue" }, { key: "operating-profit", label: "Operating profit" }, { key: "expenses", label: "Expenses" }, { key: "net-profit", label: "Net profit" }] as const;
const balanceSheetMetrics = [{ key: "total-assets", label: "Total assets" }, { key: "total-equity", label: "Total equity" }, { key: "cash-and-equivalents", label: "Cash & equivalents" }, { key: "borrowings", label: "Borrowings" }] as const;
const cashFlowMetrics = [{ key: "operating-cash-flow", label: "Operating cash flow" }, { key: "investing-cash-flow", label: "Investing cash flow" }, { key: "financing-cash-flow", label: "Financing cash flow" }, { key: "free-cash-flow", label: "Free cash flow" }] as const;

type CompanyFinancialsProps = {
  financials: CompanyFinancials | null;
};

export function CompanyFinancials({ financials }: CompanyFinancialsProps) {
  if (!financials) {
    return <section className="mt-10 rounded-lg border border-dashed border-slate-300 bg-white p-6" aria-labelledby="financial-data-unavailable"><h2 className="font-semibold text-slate-950" id="financial-data-unavailable">Financial data unavailable</h2><p className="mt-2 text-sm leading-6 text-slate-600">Mock financial statements have not been seeded for this company yet.</p></section>;
  }

  return <div className="mt-10 space-y-10"><RatioSummary ratios={financials.ratios} /><FinancialStatementTable metrics={profitLossMetrics} statement={financials.annualProfitLoss} title="Annual profit & loss" /><FinancialStatementTable metrics={profitLossMetrics} statement={financials.quarterlyProfitLoss} title="Quarterly profit & loss" /><FinancialStatementTable metrics={balanceSheetMetrics} statement={financials.annualBalanceSheet} title="Balance sheet" /><FinancialStatementTable metrics={cashFlowMetrics} statement={financials.annualCashFlow} title="Cash flow" /></div>;
}
