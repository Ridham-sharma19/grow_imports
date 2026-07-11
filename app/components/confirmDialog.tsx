"use client";

interface ConfirmDialogProps {
  open: boolean;
  totalRecords: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  open,
  totalRecords,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">

      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

        {/* Header */}
        <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">
            Confirm Import
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Review your data before importing it into the CRM.
          </p>
        </div>

        {/* Body */}
        <div className="space-y-4 px-5 py-6 sm:px-6">

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-sm leading-6 text-gray-700">
              You are about to import
              <span className="mx-1 font-semibold text-gray-900">
                {totalRecords}
              </span>
              records into <span className="font-semibold">GrowEasy CRM</span>.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm leading-6 text-amber-800">
              Please verify the preview before continuing. Once imported,
              the records will be processed by AI and this action cannot
              be undone.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">

          <button
            onClick={onCancel}
            className="w-full rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-100 sm:w-auto"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="w-full rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-orange-600 active:scale-[0.98] sm:w-auto"
          >
            Import Records
          </button>

        </div>

      </div>

    </div>
  );
}