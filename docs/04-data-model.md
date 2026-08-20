# Data Model

## Principles
Support NSE/BSE research independently of any provider. Preserve financial-data provenance and period semantics.

## Core Entities
- Company.
- Security.
- Industry.
- PriceSnapshot.
- FinancialPeriod.
- ProfitLoss.
- BalanceSheet.
- CashFlow.
- FinancialMetric.
- Ratio.
- ScreeningDefinition.
- Watchlist.
- WatchlistItem.

User/auth entities are deferred.

## Company
Business entity with name, sector, industry, identifiers, description, timestamps.

## Security
Listed instrument with companyId, exchange, symbol, exchange identifier, ISIN where available, and active status.

## FinancialPeriod
Explicit period type, start/end, fiscal year, quarter, and reporting date.

## Financial Data
Preserve company/security, period, statement type, metric, value, unit, currency, standalone/consolidated status, reported/derived status, source, provider record ID where available, and importedAt.

## Ratios
Distinguish provider-reported ratios from calculated ratios.

Examples: PE, PB, ROE, ROCE, Debt/Equity, margins, growth, EPS.

## Screening
Store validated structured definitions rather than raw SQL.

## Watchlists
MVP watchlists do not require authentication. Keep future ownership optional at the domain boundary.

## Indexing
Prioritize exchange+symbol, identifiers, reporting periods, commonly screened metrics, and company/industry relationships.

## Integrity
Do not silently mix standalone/consolidated data or incompatible periods. Preserve historical records.
