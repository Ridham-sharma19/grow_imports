"use client";

interface ImportProgressProps {
  currentBatch: number;
  totalBatches: number;
  isProcessing: boolean;
}

export default function ImportProgress({
  currentBatch,
  totalBatches,
  isProcessing,
}: ImportProgressProps) {
  if (!isProcessing) return null;

  const progress =
    totalBatches === 0
      ? 0
      : (currentBatch / totalBatches) * 100;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Import in Progress
          </h2>

          <p className="mt-1 text-sm leading-6 text-gray-500">
            AI is extracting and validating CRM records.
          </p>
        </div>

        <span className="w-fit rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600">
          {Math.round(progress)}%
        </span>

      </div>

      {/* Progress Bar */}
      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-gray-100">

        <div
          className="h-full rounded-full bg-orange-500 transition-all duration-500 ease-in-out"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">

        <span>
          Batch {currentBatch} of {totalBatches}
        </span>

        <span className="font-medium text-gray-700">
          Processing...
        </span>

      </div>

      <p className="mt-5 text-xs leading-5 text-gray-400">
        Please keep this page open until the import completes.
      </p>

    </div>
  );
}