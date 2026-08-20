# Product Requirements

## Vision
Build a modern NSE/BSE stock research and screening web app with an independent implementation and UI.

## Confirmed Decisions
- NSE/BSE only.
- Next.js App Router + TypeScript.
- Tailwind CSS + shadcn/ui.
- PostgreSQL + Drizzle ORM.
- Zod validation.
- MVP without login.
- MVP uses mock/seed data.
- Real provider later through an abstraction.
- Advanced screener architecture from the beginning.
- AI features later.
- React/UI component maximum: 300 lines.
- No file contains more than one major responsibility.

## MVP
- Company search.
- Company research.
- Financial statements.
- Quarterly/annual analysis.
- Ratios and trends.
- Advanced screening domain.
- Watchlists without requiring authentication.
- Peer comparison.
- CSV export.

## Advanced Screener
The underlying architecture must support:
- AND/OR.
- Nested groups.
- Comparisons.
- Ranges.
- Period-aware metrics.
- Derived ratios.
- Industry comparisons.
- Company comparisons.

The first UI may expose fewer controls, but the architecture must not block these capabilities.

## Later
- Authentication.
- Real provider.
- Monitoring and alerts.
- AI research assistant.
- Portfolio analytics.
- Valuation.
- Backtesting.

## Out of Scope
- Brokerage order execution.
- Production AI in MVP.
- Provider-dependent live functionality in MVP.
