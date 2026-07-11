import { z } from "zod";

const crmStatusEnum = z.enum([
  "GOOD_LEAD_FOLLOW_UP",
  "DID_NOT_CONNECT",
  "BAD_LEAD",
  "SALE_DONE",
]);

const dataSourceEnum = z.enum([
  "leads_on_demand",
  "meridian_tower",
  "eden_park",
  "varah_swamy",
  "sarjapur_plots",
]);

export const CRMRecordSchema = z.object({
  created_at: z.string().default(""),
  name: z.string().default(""),
  email: z.string().default(""),
  country_code: z.string().default(""),
  mobile_without_country_code: z.string().default(""),
  company: z.string().default(""),
  city: z.string().default(""),
  state: z.string().default(""),
  country: z.string().default(""),
  lead_owner: z.string().default(""),

  crm_status: z.union([
    crmStatusEnum,
    z.literal("")
  ]).default(""),

  crm_note: z.string().default(""),

  data_source: z.union([
    dataSourceEnum,
    z.literal("")
  ]).default(""),

  possession_time: z.string().default(""),

  description: z.string().default("")
});

export type CRMRecord = z.infer<typeof CRMRecordSchema>;

export interface ValidationResult {
  validRecords: CRMRecord[];
  skippedRecords: {
    record: unknown;
    reason: string;
  }[];
}

export function validateCRMRecords(
  records: unknown[]
): ValidationResult {
  const validRecords: CRMRecord[] = [];

  const skippedRecords: {
    record: unknown;
    reason: string;
  }[] = [];

  for (const record of records) {
    const parsed = CRMRecordSchema.safeParse(record);

    if (!parsed.success) {
      skippedRecords.push({
        record,
        reason: "Invalid CRM schema",
      });

      continue;
    }

    const crm = parsed.data;

    // Assignment rule:
    // Skip if neither email nor phone exists.
    if (
      crm.email.trim() === "" &&
      crm.mobile_without_country_code.trim() === ""
    ) {
      skippedRecords.push({
        record,
        reason: "Missing email and mobile number",
      });

      continue;
    }

    validRecords.push(crm);
  }

  return {
    validRecords,
    skippedRecords,
  };
}