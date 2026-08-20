import Link from "next/link";

import type { CompanySearchResult } from "@/lib/market-data/market-data-provider";

type CompanySearchResultsProps = {
  query: string;
  results: CompanySearchResult[];
};

export function CompanySearchResults({ query, results }: CompanySearchResultsProps) {
  if (results.length === 0) {
    return <p className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600">No companies matched “{query}”. Try a company name or NSE symbol.</p>;
  }

  return (
    <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white" aria-label="Company search results">
      {results.map(({ company, security }) => (
        <li key={security.symbol}>
          <Link className="block px-5 py-4 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600" href={`/companies/${security.symbol}`}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="font-semibold text-slate-950">{company.name}</h2>
                <p className="mt-1 text-sm text-slate-600">{company.sector} · {company.industry}</p>
              </div>
              <span className="rounded bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">{security.exchange}: {security.symbol}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
