import { ResearchEntryCard } from "@/components/home/research-entry-card";
import { CompanySearchForm } from "@/components/company/company-search-form";

const entryPoints = [
  {
    description: "Find listed companies by name, NSE symbol, or supported BSE identifier.",
    href: "/search",
    title: "Company research",
  },
  {
    description: "Build structured filters for ratios, prices, growth, and period-aware metrics.",
    href: "/screener",
    title: "Advanced screener",
  },
  {
    description: "Keep a local set of companies to review as the research experience grows.",
    href: "/watchlists",
    title: "Watchlists",
  },
];

export function ResearchHome() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold tracking-wide text-indigo-700 uppercase">Indian equity research</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Research businesses with context, not just a ticker.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Explore NSE and BSE companies, compare reported financials across periods, and discover ideas with transparent screening criteria.
        </p>
        <div className="mt-7 max-w-2xl"><CompanySearchForm /></div>
      </section>

      <section aria-labelledby="entry-points" className="mt-12">
        <h2 className="text-xl font-semibold text-slate-950" id="entry-points">Start researching</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {entryPoints.map((entryPoint) => <ResearchEntryCard key={entryPoint.title} {...entryPoint} />)}
        </div>
      </section>

      <section className="mt-12 rounded-xl border border-indigo-100 bg-indigo-50 px-6 py-7" aria-labelledby="data-notice">
        <h2 className="text-base font-semibold text-indigo-950" id="data-notice">A dependable data foundation is coming next</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-indigo-900">
          The MVP will begin with normalized mock market data before a verified provider is connected. Every financial record will retain its period, source, unit, and reported-versus-derived status.
        </p>
      </section>
    </main>
  );
}
