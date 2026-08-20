# AGENTS.md

## Project
Indian stock research and screening web app using Next.js. Inspired by stock-research workflows such as Screener.in, but with an independent UI, architecture, implementation, and data layer.

## Source of Truth
Read the relevant `docs/*.md` file before implementing a feature. `AGENTS.md` is the engineering governance source of truth.

## Confirmed Stack
- Next.js App Router
- TypeScript strict
- Tailwind CSS
- shadcn/ui
- PostgreSQL
- Drizzle ORM
- Zod
- Mock/seed data for MVP
- Real market-data provider later

Do not replace these technologies without explicit approval.

## MVP Decisions
- No authentication in MVP.
- Mock/seed data initially.
- Real provider later behind an abstraction.
- Advanced screening architecture from the beginning.
- AI features later.

## AI Workflow
For every non-trivial change:
1. Inspect the existing project, relevant files, components, services, types, schema, and docs.
2. Explain planned changes, affected files, architecture decisions, and assumptions.
3. Implement the smallest complete change without unrelated refactoring.
4. Type-check, lint, test, and verify the affected flow where applicable.
5. Report remaining issues.

Do not guess what already exists.

## TypeScript
- Strict TypeScript.
- Never use `any`.
- Avoid unnecessary assertions.
- Prefer explicit domain types.
- Use discriminated unions for complex state.
- Validate external input with Zod.

## Next.js
- App Router only.
- Server Components by default.
- `"use client"` only when needed for browser APIs, local state, event handlers, or interactive libraries.
- Keep server-only modules out of Client Components.

## Architecture
```text
UI
 ↓
feature/service layer
 ↓
repository/data-access layer
 ↓
database/external provider
```

Ownership:
- `src/app` → routes/pages
- `src/components` → reusable UI
- `src/hooks` → client interaction/state
- `src/lib/api` → API/service clients
- `src/lib/db` → Drizzle/database
- `src/lib/screening` → screening engine
- `src/lib/formulas` → safe formula evaluator
- `src/lib/market-data` → provider abstraction/adapters
- `src/types` → domain types
- `src/config` → static configuration

Never put database queries in UI components or complex business logic in presentation components.

## Single Responsibility
**No file should contain more than one major responsibility.**

Separate UI rendering, business logic, API calls, database queries, financial calculations, screening logic, validation, and transformations when they are distinct responsibilities.

## Component Size
**No React/UI component may exceed 300 lines. Hard limit.**

Guidance:
- 0–200: preferred
- 200–250: monitor
- 250–300: consider extraction
- >300: must split

Do not evade this rule by moving a large unrelated block to another file.

## Advanced Screener
Support the domain model for:
- AND/OR
- nested groups
- comparisons
- ranges
- period-aware metrics
- derived ratios
- industry comparisons
- company comparisons

Use a typed AST/query model. Never concatenate raw user expressions into SQL. Use validated fields/operators and parameterized queries.

## Custom Formulas
Never execute arbitrary JavaScript. Use a controlled parser/evaluator with an allowlist of variables, operators, functions, and numeric constants.

## Financial Data Integrity
Preserve:
- source/provider
- reporting period
- statement type
- unit
- currency
- reported vs derived status
- import timestamp

Do not silently mix standalone/consolidated, annual/quarterly, reported/calculated, or adjusted/unadjusted data.

## Data Provider
MVP uses mock/seed data. Production uses:
```text
Application → MarketDataService → MarketDataProvider → MockProvider / RealProvider
```
Do not couple UI to a provider. Do not build production functionality around scraping Screener.in.

## Database
PostgreSQL + Drizzle ORM.
- Use migrations.
- Add useful indexes.
- Use transactions where consistency requires.
- Keep DB access in the data layer.
- Preserve historical financial records.
- Never expose credentials client-side.

## Security
- Never commit secrets.
- Never expose private API keys to Client Components.
- Validate user input.
- Prevent SQL injection and arbitrary formula execution.
- Add authorization only when authentication is introduced.
- Never expose stack traces or provider secrets.

## UI
Use Tailwind CSS + shadcn/ui. Follow `docs/05-ui-pages-and-components.md`.
- Responsive
- Accessible
- Keyboard-friendly
- Clear financial hierarchy
- Loading/error/empty states
- Semantic tables
- Do not copy Screener.in's exact visual design.

## Testing
Prioritize screening operators/groups, financial and ratio calculations, formula evaluation, API validation, and important UI behavior. Test nulls, zero denominators, negative values, missing periods, invalid operators/formulas, empty results, and pagination boundaries.

## Definition of Done
- [ ] Requirements satisfied
- [ ] Relevant docs reviewed
- [ ] Existing architecture inspected
- [ ] Existing abstractions reused
- [ ] No file has multiple major responsibilities
- [ ] No React/UI component exceeds 300 lines
- [ ] No `any`
- [ ] External input validated
- [ ] Loading/error/empty states handled
- [ ] Responsive/accessibility considered
- [ ] Important business logic tested
- [ ] Type-check passes
- [ ] Lint passes where configured
- [ ] No secrets exposed
- [ ] No unrelated changes
