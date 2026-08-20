import { notFound } from "next/navigation";

import { CompanyOverview } from "@/components/company/company-overview";
import { CompanyFinancials } from "@/components/company/company-financials";
import { CompanyResearchSupplement } from "@/components/company/company-research-supplement";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";
import { companyService } from "@/lib/api/company-service";

type CompanyPageProps = {
  params: Promise<{ symbol: string }>;
};

export default async function CompanyPage({ params }: CompanyPageProps) {
  const { symbol } = await params;
  const profile = await companyService.getBySymbol(symbol);

  if (!profile) {
    notFound();
  }

  const [financials, supplement] = await Promise.all([companyService.getFinancialsBySymbol(symbol), companyService.getResearchSupplementBySymbol(symbol)]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <div className="flex-1">
        <CompanyOverview profile={profile} />
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"><CompanyResearchSupplement supplement={supplement} /><CompanyFinancials financials={financials} /></div>
      </div>
      <AppFooter />
    </div>
  );
}
