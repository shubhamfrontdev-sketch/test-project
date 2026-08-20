type CompanySearchFormProps = {
  defaultValue?: string;
};

export function CompanySearchForm({ defaultValue = "" }: CompanySearchFormProps) {
  return (
    <form action="/search" className="flex flex-col gap-3 sm:flex-row" role="search">
      <label className="sr-only" htmlFor="company-search">Search companies</label>
      <input
        className="min-h-11 flex-1 rounded-md border border-slate-300 bg-white px-3 text-slate-950 shadow-sm outline-none placeholder:text-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
        defaultValue={defaultValue}
        id="company-search"
        name="q"
        placeholder="Search by company name, NSE symbol, or ISIN"
        type="search"
      />
      <button className="min-h-11 rounded-md bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" type="submit">
        Search
      </button>
    </form>
  );
}
