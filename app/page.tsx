"use client";

import { useState } from "react";
import Papa from "papaparse";

import UploadBox from "@/app/components/uploadzone";
import PreviewTable from "@/app/components/previewTable";
import ConfirmDialog from "@/app/components/confirmDialog";
import ImportProgress from "@/app/components/importProgress";
import ResultTable from "@/app/components/resultTable";
import SkippedRecordsTable from "@/app/components/skipableRecordsTeble";
import SummaryCards from "@/app/components/summaryCard";
import EmptyState from "@/app/components/emptyState";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [previewRows, setPreviewRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [result, setResult] = useState<any>(null);

  function handleFile(selectedFile: File) {
    setFile(selectedFile);
    setResult(null);
    setMessage(null);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setPreviewRows(results.data as any[]);
      },
    });
  }

  async function handleImport() {
    if (!file) return;

    setLoading(true);
    setResult(null);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/import", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Import failed");
      }

      setResult(data);

      setMessage({
        type: "success",
        text: "Import completed successfully!",
      });
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err.message || "Import failed",
      });
    } finally {
      setLoading(false);
    }
  }

  function resetAll() {
    setFile(null);
    setPreviewRows([]);
    setResult(null);
    setMessage(null);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-50">

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}

        <div className="mb-8 sm:mb-10">

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            AI CRM CSV Importer
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Upload a CSV file and let AI intelligently map your data into
            GrowEasy CRM.
          </p>

        </div>

        <div className="space-y-8">

          <UploadBox
            file={file}
            onFileSelect={handleFile}
            onRemove={resetAll}
          />

          {message && (
            <div
              className={`rounded-xl border p-4 text-sm font-medium ${
                message.type === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {previewRows.length > 0 && (
            <>
              <PreviewTable rows={previewRows} />

              {/* Buttons */}

              <div className="flex flex-col gap-3 sm:flex-row">

                <button
                  onClick={() => setShowConfirm(true)}
                  className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-black sm:w-auto"
                >
                  Confirm Import
                </button>

                <button
                  onClick={resetAll}
                  className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 sm:w-auto"
                >
                  Reset
                </button>

              </div>
            </>
          )}

          <ConfirmDialog
            open={showConfirm}
            totalRecords={previewRows.length}
            onCancel={() => setShowConfirm(false)}
            onConfirm={() => {
              setShowConfirm(false);
              handleImport();
            }}
          />

          {loading && (
            <ImportProgress
              currentBatch={1}
              totalBatches={1}
              isProcessing={true}
            />
          )}

          {result && (
            <>
              <SummaryCards
                imported={result.imported}
                skipped={result.skipped}
              />

              {result.records?.length > 0 ? (
                <ResultTable rows={result.records} />
              ) : (
                <EmptyState
                  title="No Valid Records"
                  description="AI couldn't extract any valid CRM records."
                />
              )}

              <SkippedRecordsTable
                rows={result.skippedRecords ?? []}
              />
            </>
          )}

        </div>

      </div>

    </main>
  );
}