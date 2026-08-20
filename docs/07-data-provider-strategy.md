# Data Provider Strategy

## Goal
Keep UI and screening independent of a specific market-data vendor.

## MVP
Use mock/seed data shaped like real domain objects:
- Companies.
- Securities.
- Prices.
- Financial periods.
- Financial statements.
- Ratios.
- Industry data.

Do not hard-code financial mock data into UI components.

## Abstraction
```text
MarketDataService
        ↓
MarketDataProvider
        ├── MockMarketDataProvider
        └── RealMarketDataProvider
```

## Provider Responsibilities
Adapters may handle company lookup, securities, prices, financial statements, metadata, and ratios. Normalize provider responses before they reach the domain/UI.

## Provenance
Preserve provider/source, provider record ID where available, import time, period, currency, unit, statement type, standalone/consolidated status, and reported/derived status.

## Screener
Run screening against normalized application data, not provider-specific response objects.

## Real Provider
When selected:
1. Define requirements.
2. Implement adapter.
3. Normalize data.
4. Validate imports.
5. Store provenance.
6. Add retries/error handling.
7. Add update/import jobs.
8. Test historical consistency.

## Screener.in
Screener.in can be a product/workflow reference. Do not make production functionality depend on unauthorized scraping or copying proprietary implementation/data.

## Provider Changes
The architecture should support:
```text
Mock → Provider A → Provider B
```
without UI rewrites.
