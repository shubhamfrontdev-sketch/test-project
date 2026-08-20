# Feature Specification

## Company Search
Search by NSE symbol, supported BSE identifier, or company name.

## Company Page
Focused sections:
- Company header.
- Market summary.
- Key metrics.
- Price chart.
- Profit & loss.
- Balance sheet.
- Cash flow.
- Quarterly results.
- Annual results.
- Ratios.
- Peer comparison.

Each major section must have a focused responsibility and stay under the 300-line component limit.

## Financial Statements
Preserve source/provider, reporting period, statement type, unit, currency, standalone/consolidated status, reported/derived status, and import timestamp.

## Advanced Screener
Use a typed condition tree such as:
```text
AND
├── ROCE > 15
├── Market Cap > 10000
└── OR
    ├── PE < Industry PE
    └── Debt/Equity < 0.5
```
Never accept raw SQL or concatenate user expressions into SQL.

## Custom Formulas
If implemented, use a controlled parser/evaluator. Never execute arbitrary JavaScript.

## Watchlists
MVP watchlists do not require authentication. Design ownership so authentication can be added later.

## Comparison
Normalize periods, units, reported/derived status, and other data semantics before comparing.

## Export
Support CSV for relevant research/screening results.

## States
Major data-driven screens must support loading, error, empty, and populated states.

## Accessibility
Use semantic HTML, keyboard interaction, labels, focus states, semantic tables, and accessible dialogs.
