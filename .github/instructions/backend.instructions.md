---
applyTo: "src/app/api/**/*.ts,src/lib/api/**/*.ts,src/lib/screening/**/*.ts,src/lib/formulas/**/*.ts,src/lib/market-data/**/*.ts"
---
# Backend Instructions
- Never use `any`.
- Validate external input with Zod.
- Separate services, validation, and data access.
- Use parameterized queries.
- Never concatenate user input into SQL.
- Screening uses a typed structured query/AST with nested AND/OR support.
- Custom formulas use a safe allowlisted evaluator.
- Keep market-data providers behind an interface.
- MVP uses mock data; real provider integration comes later.
- No file should contain more than one major responsibility.
