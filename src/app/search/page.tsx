import { CompanySearchForm } from "@/components/company/company-search-form";
import { CompanySearchResults } from "@/components/company/company-search-results";
import { AppFooter } from "@/components/layout/app-footer";
import { AppHeader } from "@/components/layout/app-header";
import { companyService } from "@/lib/api/company-service";
import { parseCompanySearchQuery } from "@/lib/api/company-search-validation";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = parseCompanySearchQuery(q);
  const results = query ? await companyService.search(query) : [];

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Company research</h1>
        <p className="mt-3 text-slate-600">Search mock NSE/BSE company data by name, symbol, or identifier.</p>
        <div className="mt-7"><CompanySearchForm defaultValue={query ?? ""} /></div>
        {query ? <section className="mt-8"><h2 className="mb-3 text-lg font-semibold text-slate-950">Results for “{query}”</h2><CompanySearchResults query={query} results={results} /></section> : <p className="mt-8 rounded-lg border border-dashed border-slate-300 p-5 text-sm text-slate-600">Enter a company name or symbol to start researching.</p>}
      </main>
      <AppFooter />
    </div>
  );
}
