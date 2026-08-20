export type Currency = "INR";
export type DataStatus = "derived" | "reported";
export type FinancialPeriodType = "annual" | "quarterly";
export type ReportingScope = "consolidated" | "standalone";
export type StatementType = "balance-sheet" | "cash-flow" | "profit-loss" | "ratio";
export type Unit = "crore" | "number" | "percent";

export type FinancialPeriod = {
  endDate: string;
  fiscalYear: number;
  periodType: FinancialPeriodType;
  reportingDate: string;
  startDate: string;
};

export type FinancialRecord = {
  companyId: string;
  currency: Currency;
  dataStatus: DataStatus;
  importedAt: string;
  period: FinancialPeriod;
  providerRecordId: string;
  reportingScope: ReportingScope;
  source: string;
  statementType: StatementType;
  unit: Unit;
  value: number;
};

export type ProfitLossMetric = "expenses" | "net-profit" | "operating-profit" | "revenue";
export type BalanceSheetMetric = "borrowings" | "cash-and-equivalents" | "total-assets" | "total-equity";
export type CashFlowMetric = "financing-cash-flow" | "free-cash-flow" | "investing-cash-flow" | "operating-cash-flow";

export type RatioMetric = "debt-to-equity" | "net-profit-margin" | "roce" | "roe";

export type FinancialStatement<TMetric extends string> = {
  periods: FinancialPeriod[];
  records: Array<FinancialRecord & { metric: TMetric }>;
  statementType: Exclude<StatementType, "ratio">;
};

export type RatioSeries = {
  periods: FinancialPeriod[];
  records: Array<FinancialRecord & { metric: RatioMetric }>;
};

export type CompanyFinancials = {
  annualBalanceSheet: FinancialStatement<BalanceSheetMetric>;
  annualCashFlow: FinancialStatement<CashFlowMetric>;
  annualProfitLoss: FinancialStatement<ProfitLossMetric>;
  quarterlyProfitLoss: FinancialStatement<ProfitLossMetric>;
  ratios: RatioSeries;
};
