import { MarketDataService } from "@/lib/market-data/market-data-service";
import { MockMarketDataProvider } from "@/lib/market-data/mock-market-data-provider";

const marketDataService = new MarketDataService(new MockMarketDataProvider());

export const companyService = {
  getBySymbol(symbol: string) {
    return marketDataService.getCompanyBySymbol(symbol);
  },
  getFinancialsBySymbol(symbol: string) {
    return marketDataService.getFinancialsBySymbol(symbol);
  },
  getResearchSupplementBySymbol(symbol: string) {
    return marketDataService.getResearchSupplementBySymbol(symbol);
  },
  search(query: string) {
    return marketDataService.searchCompanies(query);
  },
};
