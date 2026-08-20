import { FinancialStatementTable } from "@/components/company/financial-statement-table";
import { RatioSummary } from "@/components/company/ratio-summary";
import type { CompanyFinancials } from "@/types/financial";

type CompanyFinancialsProps = {
  financials: CompanyFinancials | null;
};

export function CompanyFinancials({ financials }: CompanyFinancialsProps) {
  if (!financials) {
    return <section className="mt-10 rounded-lg border border-dashed border-slate-300 bg-white p-6" aria-labelledby="financial-data-unavailable"><h2 className="font-semibold text-slate-950" id="financial-data-unavailable">Financial data unavailable</h2><p className="mt-2 text-sm leading-6 text-slate-600">Mock financial statements have not been seeded for this company yet.</p></section>;
  }

  return <div className="mt-10 space-y-10"><RatioSummary ratios={financials.ratios} /><FinancialStatementTable statement={financials.annualProfitLoss} title="Annual profit & loss" /><FinancialStatementTable statement={financials.quarterlyProfitLoss} title="Quarterly profit & loss" /></div>;
}
