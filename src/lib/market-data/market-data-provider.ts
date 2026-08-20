import type { CompanyProfile, CompanyResearchSupplement } from "@/types/company";
import type { CompanyFinancials } from "@/types/financial";

export type CompanySearchResult = {
  company: CompanyProfile["company"];
  security: CompanyProfile["primarySecurity"];
};

export interface MarketDataProvider {
  getCompanyBySymbol(symbol: string): Promise<CompanyProfile | null>;
  getFinancialsBySymbol(symbol: string): Promise<CompanyFinancials | null>;
  getResearchSupplementBySymbol(symbol: string): Promise<CompanyResearchSupplement | null>;
  searchCompanies(query: string): Promise<CompanySearchResult[]>;
}
