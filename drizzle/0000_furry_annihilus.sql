CREATE TYPE "public"."financial_data_status" AS ENUM('reported', 'derived');--> statement-breakpoint
CREATE TYPE "public"."exchange" AS ENUM('NSE', 'BSE');--> statement-breakpoint
CREATE TYPE "public"."financial_period_type" AS ENUM('annual', 'quarterly');--> statement-breakpoint
CREATE TYPE "public"."reporting_scope" AS ENUM('consolidated', 'standalone');--> statement-breakpoint
CREATE TYPE "public"."statement_type" AS ENUM('profit-loss', 'balance-sheet', 'cash-flow', 'ratio');--> statement-breakpoint
CREATE TABLE "companies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"sector" varchar(160) NOT NULL,
	"industry" varchar(160) NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "financial_periods" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"company_id" uuid NOT NULL,
	"period_type" "financial_period_type" NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date NOT NULL,
	"fiscal_year" numeric(4, 0) NOT NULL,
	"quarter" numeric(1, 0),
	"reporting_date" date NOT NULL
);
--> statement-breakpoint
CREATE TABLE "financial_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"company_id" uuid NOT NULL,
	"period_id" uuid NOT NULL,
	"statement_type" "statement_type" NOT NULL,
	"metric" varchar(100) NOT NULL,
	"value" numeric(22, 6) NOT NULL,
	"unit" varchar(32) NOT NULL,
	"currency" varchar(3) NOT NULL,
	"reporting_scope" "reporting_scope" NOT NULL,
	"data_status" "financial_data_status" NOT NULL,
	"source" varchar(120) NOT NULL,
	"provider_record_id" varchar(255) NOT NULL,
	"imported_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "price_snapshots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"security_id" uuid NOT NULL,
	"as_of" timestamp with time zone NOT NULL,
	"last_price" numeric(18, 4) NOT NULL,
	"day_change_percent" numeric(10, 4) NOT NULL,
	"market_capitalization" numeric(22, 2) NOT NULL,
	"currency" varchar(3) NOT NULL,
	"source" varchar(120) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "securities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"company_id" uuid NOT NULL,
	"exchange" "exchange" NOT NULL,
	"symbol" varchar(32) NOT NULL,
	"exchange_identifier" varchar(64),
	"isin" varchar(16),
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
ALTER TABLE "financial_periods" ADD CONSTRAINT "financial_periods_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "financial_records" ADD CONSTRAINT "financial_records_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "financial_records" ADD CONSTRAINT "financial_records_period_id_financial_periods_id_fk" FOREIGN KEY ("period_id") REFERENCES "public"."financial_periods"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "price_snapshots" ADD CONSTRAINT "price_snapshots_security_id_securities_id_fk" FOREIGN KEY ("security_id") REFERENCES "public"."securities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "securities" ADD CONSTRAINT "securities_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "companies_industry_index" ON "companies" USING btree ("industry");--> statement-breakpoint
CREATE UNIQUE INDEX "financial_periods_company_period_unique" ON "financial_periods" USING btree ("company_id","period_type","end_date");--> statement-breakpoint
CREATE INDEX "financial_periods_company_end_date_index" ON "financial_periods" USING btree ("company_id","end_date");--> statement-breakpoint
CREATE UNIQUE INDEX "financial_records_provider_unique" ON "financial_records" USING btree ("source","provider_record_id");--> statement-breakpoint
CREATE INDEX "financial_records_screening_index" ON "financial_records" USING btree ("metric","company_id","period_id");--> statement-breakpoint
CREATE INDEX "price_snapshots_security_as_of_index" ON "price_snapshots" USING btree ("security_id","as_of");--> statement-breakpoint
CREATE UNIQUE INDEX "securities_exchange_symbol_unique" ON "securities" USING btree ("exchange","symbol");--> statement-breakpoint
CREATE INDEX "securities_company_index" ON "securities" USING btree ("company_id");