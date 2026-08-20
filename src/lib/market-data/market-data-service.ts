import type { CompanyProfile } from "@/types/company";
import type { CompanyFinancials } from "@/types/financial";
import type { CompanySearchResult, MarketDataProvider } from "@/lib/market-data/market-data-provider";

export class MarketDataService {
  constructor(private readonly provider: MarketDataProvider) {}

  getCompanyBySymbol(symbol: string): Promise<CompanyProfile | null> {
    return this.provider.getCompanyBySymbol(symbol);
  }

  getFinancialsBySymbol(symbol: string): Promise<CompanyFinancials | null> {
    return this.provider.getFinancialsBySymbol(symbol);
  }

  searchCompanies(query: string): Promise<CompanySearchResult[]> {
    return this.provider.searchCompanies(query);
  }
}
