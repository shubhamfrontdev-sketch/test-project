# Next.js Architecture

## Stack
Next.js App Router, TypeScript strict, Tailwind CSS, shadcn/ui, PostgreSQL, Drizzle ORM, Zod.

## Layers
```text
UI
 ↓
feature/service layer
 ↓
repository/data-access layer
 ↓
database/external provider
```

## Structure
```text
src/
├── app/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── company/
│   ├── screener/
│   └── watchlist/
├── hooks/
├── lib/
│   ├── api/
│   ├── db/
│   ├── screening/
│   ├── formulas/
│   └── market-data/
├── types/
└── config/
```

## Responsibilities
No file should contain more than one major responsibility.

## Component Limit
**300 lines maximum per React/UI component.** Over 300 must be split into meaningful focused components/hooks/services.

## Rendering
Server Components by default. Use Client Components only when required.

## Data Access
```text
CompanyPage → CompanyService → CompanyRepository → Drizzle → PostgreSQL
```
Never access the database directly from UI components.

## Provider Abstraction
```text
MarketDataService → MarketDataProvider → MockProvider / RealProvider
```
MVP uses mock data. Provider-specific response formats must be normalized.

## Screener
Use a typed AST/query model supporting AND, OR, nested groups, comparisons, ranges, period-aware metrics, derived ratios, and relative industry/company comparisons.

Use parameterized queries and validated fields/operators.

## Validation
Use Zod at external boundaries.

## Authentication
No authentication dependency in MVP. Add it later around user-owned resources.
