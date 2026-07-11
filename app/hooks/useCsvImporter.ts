"use client";

import { useState } from "react";
import Papa from "papaparse";

interface CRMImportResult {
  success: boolean;
  imported: number;
  skipped: number;
  records: Record<string, unknown>[];
  skippedRecords: {
    record: unknown;
    reason: string;
  }[];
}

export function useCSVImporter() {
  const [file, setFile] = useState<File | null>(null);

  const [previewRows, setPreviewRows] = useState<
    Record<string, unknown>[]
  >([]);

  const [result, setResult] =
    useState<CRMImportResult | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

 const handleFileUpload = (selectedFile: File) => {
  
  setError(null);
  setResult(null);
  setPreviewRows([]);

  if (!selectedFile.name.endsWith(".csv")) {
    setError("Please upload a valid CSV file.");
    return;
  }

  setFile(selectedFile);

  Papa.parse<Record<string, unknown>>(selectedFile, {
    header: true,
    skipEmptyLines: true,

    complete: (results) => {
      setPreviewRows(results.data);
    },

    error: (err) => {
      setError(err.message);
    },
  });
};
  const confirmImport = async () => {
    if (!file) {
      setError("Please upload a CSV first.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/import", {
        method: "POST",
        body: formData,
      });

      const data: CRMImportResult =
        await response.json();

      if (!response.ok) {
        throw new Error(
          (data as { message?: string }).message ||
            "Import failed."
        );
      }

      setResult(data);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

 
  const resetImporter = () => {
    setFile(null);
    setPreviewRows([]);
    setResult(null);
    setError(null);
  };

  return {
    file,

    previewRows,

    result,

    loading,

    error,

    handleFileUpload,

    confirmImport,

    resetImporter,
  };
}