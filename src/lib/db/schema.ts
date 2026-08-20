import {
  boolean,
  date,
  index,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

/* ── Enums ─────────────────────────────────────────────────────────── */

export const exchangeEnum = pgEnum("exchange", ["NSE", "BSE"]);

export const periodTypeEnum = pgEnum("financial_period_type", [
  "annual",
  "quarterly",
]);

export const reportingScopeEnum = pgEnum("reporting_scope", [
  "consolidated",
  "standalone",
]);

export const dataStatusEnum = pgEnum("financial_data_status", [
  "reported",
  "derived",
]);

export const statementTypeEnum = pgEnum("statement_type", [
  "profit-loss",
  "balance-sheet",
  "cash-flow",
  "ratio",
]);

/* ── Companies ─────────────────────────────────────────────────────── */

export const companies = pgTable(
  "companies",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    sector: varchar("sector", { length: 160 }).notNull(),
    industry: varchar("industry", { length: 160 }).notNull(),
    description: text("description").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("companies_industry_index").on(table.industry)],
);

/* ── Securities ────────────────────────────────────────────────────── */

export const securities = pgTable(
  "securities",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),
    exchange: exchangeEnum("exchange").notNull(),
    symbol: varchar("symbol", { length: 32 }).notNull(),
    exchangeIdentifier: varchar("exchange_identifier", { length: 64 }),
    isin: varchar("isin", { length: 16 }),
    isActive: boolean("is_active").default(true).notNull(),
  },
  (table) => [
    uniqueIndex("securities_exchange_symbol_unique").on(
      table.exchange,
      table.symbol,
    ),
    index("securities_company_index").on(table.companyId),
  ],
);

/* ── Financial Periods ─────────────────────────────────────────────── */

export const financialPeriods = pgTable(
  "financial_periods",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),
    periodType: periodTypeEnum("period_type").notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date").notNull(),
    fiscalYear: numeric("fiscal_year", { precision: 4, scale: 0 }).notNull(),
    quarter: numeric("quarter", { precision: 1, scale: 0 }),
    reportingDate: date("reporting_date").notNull(),
  },
  (table) => [
    uniqueIndex("financial_periods_company_period_unique").on(
      table.companyId,
      table.periodType,
      table.endDate,
    ),
    index("financial_periods_company_end_date_index").on(
      table.companyId,
      table.endDate,
    ),
  ],
);

/* ── Financial Records ─────────────────────────────────────────────── */

export const financialRecords = pgTable(
  "financial_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id),
    periodId: uuid("period_id")
      .notNull()
      .references(() => financialPeriods.id),
    statementType: statementTypeEnum("statement_type").notNull(),
    metric: varchar("metric", { length: 100 }).notNull(),
    value: numeric("value", { precision: 22, scale: 6 }).notNull(),
    unit: varchar("unit", { length: 32 }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull(),
    reportingScope: reportingScopeEnum("reporting_scope").notNull(),
    dataStatus: dataStatusEnum("data_status").notNull(),
    source: varchar("source", { length: 120 }).notNull(),
    providerRecordId: varchar("provider_record_id", { length: 255 }).notNull(),
    importedAt: timestamp("imported_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    uniqueIndex("financial_records_provider_unique").on(
      table.source,
      table.providerRecordId,
    ),
    index("financial_records_screening_index").on(
      table.metric,
      table.companyId,
      table.periodId,
    ),
  ],
);

/* ── Price Snapshots ───────────────────────────────────────────────── */

export const priceSnapshots = pgTable(
  "price_snapshots",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    securityId: uuid("security_id")
      .notNull()
      .references(() => securities.id),
    asOf: timestamp("as_of", { withTimezone: true }).notNull(),
    lastPrice: numeric("last_price", { precision: 18, scale: 4 }).notNull(),
    dayChangePercent: numeric("day_change_percent", {
      precision: 10,
      scale: 4,
    }).notNull(),
    marketCapitalization: numeric("market_capitalization", {
      precision: 22,
      scale: 2,
    }).notNull(),
    currency: varchar("currency", { length: 3 }).notNull(),
    source: varchar("source", { length: 120 }).notNull(),
  },
  (table) => [
    index("price_snapshots_security_as_of_index").on(
      table.securityId,
      table.asOf,
    ),
  ],
);
