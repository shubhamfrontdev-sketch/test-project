import { PeerComparison } from "@/components/company/peer-comparison";
import { PriceTrendChart } from "@/components/company/price-trend-chart";
import type { CompanyResearchSupplement } from "@/types/company";

type CompanyResearchSupplementProps = { supplement: CompanyResearchSupplement | null };

export function CompanyResearchSupplement({ supplement }: CompanyResearchSupplementProps) {
  if (!supplement) return null;
  return <div className="mt-10 grid gap-10"><PriceTrendChart points={supplement.priceHistory} /><PeerComparison peers={supplement.peers} /></div>;
}
