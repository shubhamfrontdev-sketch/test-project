# Copilot Instructions

Read `AGENTS.md` first; it is the primary engineering source of truth.

## Stack
Next.js App Router, TypeScript strict, Tailwind CSS, shadcn/ui, PostgreSQL, Drizzle ORM, Zod.

## Decisions
- MVP has no authentication.
- MVP uses mock/seed data.
- Real market-data provider comes later behind an abstraction.
- Advanced screening architecture is required from the beginning.
- AI is a later phase.
- Maximum React/UI component size is 300 lines.
- No file may contain more than one major responsibility.

## Workflow
For non-trivial changes: inspect → explain planned changes → implement → type-check/lint/test.

## Rules
- Never use `any`.
- Server Components by default.
- Client Components only when necessary.
- Reuse existing components.
- Separate UI, business logic, API, validation, and database responsibilities.
- Validate external input with Zod.
- Use Drizzle for database access.
- Parameterize queries.
- Never execute arbitrary user formulas.
- Never build SQL from raw screening expressions.
- Do not scrape Screener.in for production data.

Consult the relevant files in `docs/` before implementing product behavior.
