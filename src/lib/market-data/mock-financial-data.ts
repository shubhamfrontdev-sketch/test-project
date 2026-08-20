import type { CompanyFinancials, FinancialPeriod, FinancialRecord, ProfitLossMetric, RatioMetric } from "@/types/financial";

const importedAt = "2026-08-20T09:15:00.000Z";

const annualPeriods: FinancialPeriod[] = [
  { endDate: "2024-03-31", fiscalYear: 2024, periodType: "annual", reportingDate: "2024-04-12", startDate: "2023-04-01" },
  { endDate: "2025-03-31", fiscalYear: 2025, periodType: "annual", reportingDate: "2025-04-10", startDate: "2024-04-01" },
  { endDate: "2026-03-31", fiscalYear: 2026, periodType: "annual", reportingDate: "2026-04-09", startDate: "2025-04-01" },
];

const quarterlyPeriods: FinancialPeriod[] = [
  { endDate: "2025-09-30", fiscalYear: 2026, periodType: "quarterly", reportingDate: "2025-10-09", startDate: "2025-07-01" },
  { endDate: "2025-12-31", fiscalYear: 2026, periodType: "quarterly", reportingDate: "2026-01-09", startDate: "2025-10-01" },
  { endDate: "2026-03-31", fiscalYear: 2026, periodType: "quarterly", reportingDate: "2026-04-09", startDate: "2026-01-01" },
];

function createProfitLossRecords(periods: FinancialPeriod[], values: Record<ProfitLossMetric, number[]>): Array<FinancialRecord & { metric: ProfitLossMetric }> {
  return (Object.entries(values) as Array<[ProfitLossMetric, number[]]>).flatMap(([metric, series]) => series.map((value, index) => ({
    companyId: "company-tcs",
    currency: "INR",
    dataStatus: "reported",
    importedAt,
    metric,
    period: periods[index],
    providerRecordId: `mock-tcs-${metric}-${periods[index].endDate}`,
    reportingScope: "consolidated",
    source: "mock-seed",
    statementType: "profit-loss",
    unit: "crore",
    value,
  })));
}

function createRatioRecords(periods: FinancialPeriod[], values: Record<RatioMetric, number[]>): Array<FinancialRecord & { metric: RatioMetric }> {
  return (Object.entries(values) as Array<[RatioMetric, number[]]>).flatMap(([metric, series]) => series.map((value, index) => ({
    companyId: "company-tcs",
    currency: "INR",
    dataStatus: metric === "debt-to-equity" ? "reported" : "derived",
    importedAt,
    metric,
    period: periods[index],
    providerRecordId: `mock-tcs-${metric}-${periods[index].endDate}`,
    reportingScope: "consolidated",
    source: "mock-seed",
    statementType: "ratio",
    unit: metric === "debt-to-equity" ? "number" : "percent",
    value,
  })));
}

export const mockFinancialsBySymbol: Record<string, CompanyFinancials> = {
  TCS: {
    annualProfitLoss: {
      periods: annualPeriods,
      records: createProfitLossRecords(annualPeriods, {
        expenses: [181258, 203979, 228593],
        "net-profit": [45908, 48797, 52134],
        "operating-profit": [53540, 57437, 62201],
        revenue: [240893, 261799, 290936],
      }),
      statementType: "profit-loss",
    },
    quarterlyProfitLoss: {
      periods: quarterlyPeriods,
      records: createProfitLossRecords(quarterlyPeriods, {
        expenses: [56092, 57743, 58910],
        "net-profit": [12270, 12560, 13022],
        "operating-profit": [15073, 15469, 16114],
        revenue: [71119, 73208, 75024],
      }),
      statementType: "profit-loss",
    },
    ratios: {
      periods: annualPeriods,
      records: createRatioRecords(annualPeriods, {
        "debt-to-equity": [0.08, 0.07, 0.06],
        "net-profit-margin": [19.06, 18.64, 17.92],
        roce: [61.2, 58.7, 56.1],
        roe: [50.5, 47.9, 45.8],
      }),
    },
  },
};
