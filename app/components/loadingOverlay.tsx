"use client";

import { Loader2 } from "lucide-react";

interface LoadingOverlayProps {
  open: boolean;
  title?: string;
  message?: string;
}

export default function LoadingOverlay({
  open,
  title = "Processing Import",
  message = "AI is extracting CRM fields and validating your records. Please keep this page open.",
}: LoadingOverlayProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">

        <div className="flex flex-col items-center">

          {/* Spinner */}

          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 sm:h-16 sm:w-16">

            <Loader2 className="h-7 w-7 animate-spin text-orange-500 sm:h-8 sm:w-8" />

          </div>

          {/* Title */}

          <h2 className="mt-5 text-center text-xl font-semibold text-gray-900 sm:mt-6 sm:text-2xl">
            {title}
          </h2>

          {/* Description */}

          <p className="mt-3 max-w-sm text-center text-sm leading-6 text-gray-500">
            {message}
          </p>

          {/* Progress */}

          <div className="mt-6 w-full sm:mt-8">

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">

              <div className="h-full w-2/3 animate-pulse rounded-full bg-orange-500" />

            </div>

          </div>

          {/* Footer */}

          <p className="mt-5 text-center text-xs leading-5 text-gray-400">
            This usually takes a few seconds.
          </p>

        </div>

      </div>

    </div>
  );
}