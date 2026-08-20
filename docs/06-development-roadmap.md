# Development Roadmap

## Phase 0 — Foundation
- Next.js App Router.
- TypeScript strict.
- Tailwind + shadcn/ui.
- PostgreSQL + Drizzle.
- Zod.
- Project docs and AI instructions.
- ESLint/type-check.
- App shell.

## Phase 1 — Mock Company Research
- Domain types.
- Drizzle schema.
- Seed/mock data.
- Company search.
- Company page.
- Financial statements.
- Quarterly/annual data.
- Ratios.
- Charts.
- Peer comparison.

No authentication.

## Phase 2 — Advanced Screener
- Field registry.
- Operator registry.
- Typed screening AST.
- AND/OR.
- Nested groups.
- Period-aware conditions.
- Derived metrics.
- Industry/company comparisons.
- Parameterized query generation.
- Pagination.
- Sorting.
- CSV export.

## Phase 3 — Watchlists and Monitoring
- MVP watchlists.
- Saved screens.
- Monitoring architecture.
- Alert model.

Authentication remains optional.

## Phase 4 — Real Data Provider
- Select legitimate provider.
- Provider adapter.
- Data normalization.
- Validation.
- Provenance.
- Import/update jobs.
- Replace mock provider without changing UI/domain contracts.

Do not build production ingestion around scraping Screener.in.

## Phase 5 — Authentication
Only when requested:
- Accounts.
- Sessions.
- Ownership.
- User-specific watchlists.
- Saved screens.
- Alerts.

## Phase 6 — AI
Later:
- Company research.
- Financial summaries.
- Research Q&A.
- Risk/opportunity summaries.
- Natural-language screening assistance.

## Phase 7 — Advanced Analytics
Potential:
- Portfolio analytics.
- Valuation.
- Backtesting.
- Strategy monitoring.
- Advanced alerts.

## Feature Workflow
Inspect → explain planned changes → implement → test/validate.
