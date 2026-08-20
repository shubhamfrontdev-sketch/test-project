export type Exchange = "BSE" | "NSE";

export type Company = {
  description: string;
  id: string;
  industry: string;
  name: string;
  sector: string;
};

export type Security = {
  companyId: string;
  exchange: Exchange;
  isin: string;
  isActive: boolean;
  symbol: string;
};

export type PriceSnapshot = {
  asOf: string;
  currency: "INR";
  dayChangePercent: number;
  lastPrice: number;
  marketCapitalization: number;
  securitySymbol: string;
  source: string;
};

export type CompanyProfile = {
  company: Company;
  primarySecurity: Security;
  priceSnapshot: PriceSnapshot;
};

export type PriceHistoryPoint = {
  close: number;
  date: string;
  securitySymbol: string;
};

export type PeerComparisonEntry = {
  companyName: string;
  marketCapitalization: number;
  netProfitMargin: number;
  roce: number;
  symbol: string;
};

export type CompanyResearchSupplement = {
  peers: PeerComparisonEntry[];
  priceHistory: PriceHistoryPoint[];
};
