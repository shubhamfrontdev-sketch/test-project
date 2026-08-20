import type { CompanyProfile } from "@/types/company";

type CompanyOverviewProps = {
  profile: CompanyProfile;
};

function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2, style: "currency", currency: "INR" }).format(value);
}

function formatMarketCap(value: number): string {
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value)} Cr`;
}

export function CompanyOverview({ profile }: CompanyOverviewProps) {
  const { company, priceSnapshot, primarySecurity } = profile;
  const changeClass = priceSnapshot.dayChangePercent >= 0 ? "text-emerald-700" : "text-rose-700";

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold text-indigo-700">{primarySecurity.exchange}: {primarySecurity.symbol}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{company.name}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">{company.description}</p>
      </header>

      <section className="mt-8" aria-labelledby="market-summary">
        <h2 className="text-lg font-semibold text-slate-950" id="market-summary">Market summary</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <dt className="text-sm text-slate-500">Last price</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-950">{formatInr(priceSnapshot.lastPrice)}</dd>
            <dd className={`mt-1 text-sm font-medium ${changeClass}`}>{priceSnapshot.dayChangePercent >= 0 ? "+" : ""}{priceSnapshot.dayChangePercent.toFixed(2)}% today</dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <dt className="text-sm text-slate-500">Market capitalization</dt>
            <dd className="mt-2 text-2xl font-semibold text-slate-950">{formatMarketCap(priceSnapshot.marketCapitalization)}</dd>
            <dd className="mt-1 text-sm text-slate-500">As of {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(priceSnapshot.asOf))}</dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <dt className="text-sm text-slate-500">Classification</dt>
            <dd className="mt-2 font-semibold text-slate-950">{company.sector}</dd>
            <dd className="mt-1 text-sm text-slate-500">{company.industry}</dd>
          </div>
        </dl>
      </section>

    </main>
  );
}
