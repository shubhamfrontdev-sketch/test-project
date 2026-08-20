import type { CompanyProfile } from "@/types/company";

export const mockCompanyProfiles: CompanyProfile[] = [
  {
    company: {
      description: "A diversified technology services company serving global enterprises.",
      id: "company-tcs",
      industry: "Information Technology Services",
      name: "Tata Consultancy Services Limited",
      sector: "Information Technology",
    },
    primarySecurity: {
      companyId: "company-tcs",
      exchange: "NSE",
      isin: "INE467B01029",
      isActive: true,
      symbol: "TCS",
    },
    priceSnapshot: {
      asOf: "2026-08-20T09:15:00.000Z",
      currency: "INR",
      dayChangePercent: 0.84,
      lastPrice: 3518.4,
      marketCapitalization: 1272650,
      securitySymbol: "TCS",
      source: "mock-seed",
    },
  },
  {
    company: {
      description: "India's largest private-sector bank, offering retail and wholesale banking services.",
      id: "company-hdfc-bank",
      industry: "Private Sector Bank",
      name: "HDFC Bank Limited",
      sector: "Financial Services",
    },
    primarySecurity: {
      companyId: "company-hdfc-bank",
      exchange: "NSE",
      isin: "INE040A01034",
      isActive: true,
      symbol: "HDFCBANK",
    },
    priceSnapshot: {
      asOf: "2026-08-20T09:15:00.000Z",
      currency: "INR",
      dayChangePercent: -0.28,
      lastPrice: 1964.8,
      marketCapitalization: 1502600,
      securitySymbol: "HDFCBANK",
      source: "mock-seed",
    },
  },
  {
    company: {
      description: "An integrated energy company with refining, retail, digital, and consumer businesses.",
      id: "company-reliance",
      industry: "Refineries & Marketing",
      name: "Reliance Industries Limited",
      sector: "Energy",
    },
    primarySecurity: {
      companyId: "company-reliance",
      exchange: "NSE",
      isin: "INE002A01018",
      isActive: true,
      symbol: "RELIANCE",
    },
    priceSnapshot: {
      asOf: "2026-08-20T09:15:00.000Z",
      currency: "INR",
      dayChangePercent: 1.12,
      lastPrice: 1486.6,
      marketCapitalization: 2011600,
      securitySymbol: "RELIANCE",
      source: "mock-seed",
    },
  },
];
