"use client";

import { Loader2, UploadCloud } from "lucide-react";

interface ImportButtonProps {
  onImport: () => void;
  loading: boolean;
  disabled?: boolean;
}

export default function ImportButton({
  onImport,
  loading,
  disabled = false,
}: ImportButtonProps) {
  return (
    <div className="mt-6 flex justify-center sm:mt-8 sm:justify-end">

      <button
        onClick={onImport}
        disabled={loading || disabled}
        className={`
          inline-flex w-full items-center justify-center gap-2
          rounded-xl
          px-5 py-3
          text-sm font-medium
          transition-all duration-200
          focus:outline-none
          focus:ring-4 focus:ring-orange-100
          sm:w-auto sm:px-6
          ${
            loading || disabled
              ? "cursor-not-allowed border border-gray-200 bg-gray-100 text-gray-400 shadow-none"
              : "bg-orange-500 text-white shadow-sm hover:bg-orange-600 hover:shadow-md active:scale-[0.98]"
          }
        `}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Importing...</span>
          </>
        ) : (
          <>
            <UploadCloud className="h-4 w-4" />
            <span>Confirm Import</span>
          </>
        )}
      </button>

    </div>
  );
}