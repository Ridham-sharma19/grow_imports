import {
  AI_BATCH_SIZE,
  MAX_RETRIES,
  RETRY_DELAY,
} from "./constant";

import { generateStructuredJSON } from "./gemini";
import { SYSTEM_PROMPT } from "./prompt";

import {
  validateCRMRecords,
  type CRMRecord,
} from "./validation";

function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }

  return chunks;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function processBatch(
  batch: Record<string, unknown>[]
): Promise<CRMRecord[]> {
  return generateStructuredJSON<CRMRecord[]>(
    SYSTEM_PROMPT,
    batch
  );
}

async function processBatchWithRetry(
  batch: Record<string, unknown>[]
): Promise<CRMRecord[]> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      console.log(
        `Processing batch (${attempt}/${MAX_RETRIES})`
      );

      return await processBatch(batch);

    } catch (error) {

      lastError = error;

      const message =
        error instanceof Error ? error.message : "";

      console.error(
        `Batch failed (${attempt}/${MAX_RETRIES})`,
        message
      );

      // Stop immediately for quota exceeded
      if (
        message.includes("429") ||
        message.includes("RESOURCE_EXHAUSTED") ||
        message.includes("Quota exceeded")
      ) {
        throw error;
      }

      // Retry only for temporary server errors
      if (
        attempt < MAX_RETRIES &&
        (
          message.includes("503") ||
          message.includes("UNAVAILABLE") ||
          message.includes("network") ||
          message.includes("fetch")
        )
      ) {

        const wait =
          RETRY_DELAY * Math.pow(2, attempt - 1);

        console.log(
          `Retrying in ${wait / 1000} seconds...`
        );

        await delay(wait);

      } else {
        throw error;
      }
    }
  }

  throw lastError;
}

export interface CRMImportResult {
  imported: number;
  skipped: number;
  records: CRMRecord[];
  skippedRecords: {
    record: unknown;
    reason: string;
  }[];
}

export async function mapToCRM(
  rows: Record<string, unknown>[]
): Promise<CRMImportResult> {

  if (rows.length === 0) {
    return {
      imported: 0,
      skipped: 0,
      records: [],
      skippedRecords: [],
    };
  }

  const batches = chunkArray(rows, AI_BATCH_SIZE);

  const allValidRecords: CRMRecord[] = [];

  const allSkippedRecords: {
    record: unknown;
    reason: string;
  }[] = [];

  for (const batch of batches) {

    try {

      const aiResponse =
        await processBatchWithRetry(batch);

      const {
        validRecords,
        skippedRecords,
      } = validateCRMRecords(aiResponse);

      allValidRecords.push(...validRecords);

      allSkippedRecords.push(...skippedRecords);

    } catch (error) {

      const message =
        error instanceof Error
          ? error.message
          : "Unknown error";

      // Stop immediately if quota is exhausted
      if (
        message.includes("429") ||
        message.includes("RESOURCE_EXHAUSTED") ||
        message.includes("Quota exceeded")
      ) {
        throw new Error(
          "Gemini API quota exceeded. Please wait for the quota to reset or use a paid API key."
        );
      }

      console.error("Batch failed:", message);

      allSkippedRecords.push({
        record: batch,
        reason: message,
      });
    }
  }

  return {
    imported: allValidRecords.length,
    skipped: allSkippedRecords.length,
    records: allValidRecords,
    skippedRecords: allSkippedRecords,
  };
}