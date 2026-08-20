import { z } from "zod";

const companySearchQuerySchema = z.string().trim().min(1).max(100);

export function parseCompanySearchQuery(value: string | undefined): string | null {
  const result = companySearchQuerySchema.safeParse(value);
  return result.success ? result.data : null;
}
