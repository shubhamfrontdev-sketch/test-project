import Link from "next/link";

const navigationItems = ["Research", "Screener", "Watchlists"];

export function AppHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-2 font-semibold text-slate-950" href="/">
          <span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-sm text-white">N</span>
          <span>Nivesh Research</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
          {navigationItems.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              href={item === "Research" ? "/" : `/${item.toLowerCase()}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </nav>
        <Link
          className="rounded-md bg-slate-950 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          href="/screener"
        >
          Open screener
        </Link>
      </div>
    </header>
  );
}
