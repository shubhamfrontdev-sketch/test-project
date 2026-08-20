# UI Pages and Components

## UI Stack
Tailwind CSS + shadcn/ui. Server Components by default.

## Design Direction
Data-dense, readable, fast to scan, responsive, accessible, and independent from Screener.in's exact visual design.

## Main Pages

### Home
- Company search.
- Research entry points.
- Screener entry.
- Watchlists.

### Company Page
```text
CompanyHeader
MarketSummary
KeyMetrics
PriceChart
ProfitLoss
BalanceSheet
CashFlow
QuarterlyResults
AnnualResults
Ratios
PeerComparison
```

### Screener
```text
ScreenerPage
├── ScreenerHeader
├── FilterBuilder
│   ├── FilterGroup
│   ├── FilterCondition
│   └── OperatorSelector
├── ResultsToolbar
├── ResultsTable
└── SavedScreenActions
```

The UI should be able to represent nested groups even if the initial UX is simpler.

## Component Rule
**No React/UI component may exceed 300 lines.**
When approaching the limit, extract focused components, hooks, business logic, or repeated UI.

## Single Responsibility
No file should contain more than one major responsibility.

## Tables
Use semantic tables, clear units/periods, accessible positive/negative indications, and horizontal scrolling where necessary.

## Charts
Use clear labels, period information, meaningful tooltips, and textual context where possible.

## Forms
Use typed inputs and Zod validation. Prevent invalid screening field/operator combinations.

## States
Support loading, error, empty, and populated states.

## Responsive
Desktop-first data density is acceptable, but mobile must remain usable.

## Accessibility
Semantic HTML, keyboard navigation, focus states, labels, accessible dialogs, and appropriate ARIA.
