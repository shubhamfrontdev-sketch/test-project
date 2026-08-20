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

export type RatioMetric = "debt-to-equity" | "net-profit-margin" | "roce" | "roe";

export type FinancialStatement = {
  periods: FinancialPeriod[];
  records: Array<FinancialRecord & { metric: ProfitLossMetric }>;
  statementType: "profit-loss";
};

export type RatioSeries = {
  periods: FinancialPeriod[];
  records: Array<FinancialRecord & { metric: RatioMetric }>;
};

export type CompanyFinancials = {
  annualProfitLoss: FinancialStatement;
  quarterlyProfitLoss: FinancialStatement;
  ratios: RatioSeries;
};
