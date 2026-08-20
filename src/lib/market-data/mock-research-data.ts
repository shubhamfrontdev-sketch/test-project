import type { CompanyResearchSupplement } from "@/types/company";

export const mockResearchSupplementsBySymbol: Record<string, CompanyResearchSupplement> = {
  TCS: {
    peers: [
      { companyName: "Tata Consultancy Services Limited", marketCapitalization: 1272650, netProfitMargin: 17.92, roce: 56.1, symbol: "TCS" },
      { companyName: "Infosys Limited", marketCapitalization: 617820, netProfitMargin: 16.42, roce: 33.8, symbol: "INFY" },
      { companyName: "HCL Technologies Limited", marketCapitalization: 438190, netProfitMargin: 14.85, roce: 29.4, symbol: "HCLTECH" },
    ],
    priceHistory: [
      { close: 3244, date: "2026-03-31", securitySymbol: "TCS" }, { close: 3320, date: "2026-04-30", securitySymbol: "TCS" }, { close: 3268, date: "2026-05-31", securitySymbol: "TCS" }, { close: 3376, date: "2026-06-30", securitySymbol: "TCS" }, { close: 3460, date: "2026-07-31", securitySymbol: "TCS" }, { close: 3518.4, date: "2026-08-20", securitySymbol: "TCS" },
    ],
  },
};
