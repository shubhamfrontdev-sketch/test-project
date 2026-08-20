---
applyTo: "src/lib/db/**/*.ts,drizzle/**/*.ts,migrations/**/*.sql"
---
# Database Instructions
- PostgreSQL + Drizzle ORM.
- Use migrations and useful indexes.
- Preserve financial-data provenance and reporting periods.
- Store standalone/consolidated status explicitly.
- Distinguish reported and derived values.
- Preserve historical financial records.
- Use transactions where required.
- Never expose credentials client-side.
- No file should contain more than one major responsibility.
