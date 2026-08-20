import type { CompanyProfile, CompanyResearchSupplement } from "@/types/company";
import type { CompanyFinancials } from "@/types/financial";
import type { CompanySearchResult, MarketDataProvider } from "@/lib/market-data/market-data-provider";
import { mockCompanyProfiles } from "@/lib/market-data/mock-company-data";
import { mockFinancialsBySymbol } from "@/lib/market-data/mock-financial-data";
import { mockResearchSupplementsBySymbol } from "@/lib/market-data/mock-research-data";

function normalizeSearchText(value: string): string {
  return value.trim().toLocaleLowerCase("en-IN");
}

export class MockMarketDataProvider implements MarketDataProvider {
  async getCompanyBySymbol(symbol: string): Promise<CompanyProfile | null> {
    const normalizedSymbol = normalizeSearchText(symbol);
    return mockCompanyProfiles.find((profile) => normalizeSearchText(profile.primarySecurity.symbol) === normalizedSymbol) ?? null;
  }

  async getFinancialsBySymbol(symbol: string): Promise<CompanyFinancials | null> {
    return mockFinancialsBySymbol[symbol.trim().toUpperCase()] ?? null;
  }

  async getResearchSupplementBySymbol(symbol: string): Promise<CompanyResearchSupplement | null> {
    return mockResearchSupplementsBySymbol[symbol.trim().toUpperCase()] ?? null;
  }

  async searchCompanies(query: string): Promise<CompanySearchResult[]> {
    const normalizedQuery = normalizeSearchText(query);

    return mockCompanyProfiles
      .filter(({ company, primarySecurity }) => [company.name, primarySecurity.symbol, primarySecurity.isin]
        .some((value) => normalizeSearchText(value).includes(normalizedQuery)))
      .map(({ company, primarySecurity }) => ({ company, security: primarySecurity }));
  }
}
