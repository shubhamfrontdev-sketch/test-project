---
applyTo: "**/*.test.ts,**/*.test.tsx,**/*.spec.ts,**/*.spec.tsx"
---
# Testing Instructions
Test behavior and business rules rather than implementation details.

Prioritize:
- Screening operators and nested groups
- Financial calculations
- Ratio calculations
- Formula parsing/evaluation
- API validation
- Important UI behavior

Edge cases:
- null values
- zero denominators
- negative values
- missing periods
- invalid operators/formulas
- empty results
- pagination boundaries
