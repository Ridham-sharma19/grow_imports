"use client";

import { FileSpreadsheet } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "Upload your CSV",
  description = "Drag & drop a CSV file or click Browse to begin importing.",
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-sm transition-all sm:px-10 sm:py-20">

      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 sm:h-16 sm:w-16">
        <FileSpreadsheet
          size={26}
          className="text-orange-500 sm:h-8 sm:w-8"
        />
      </div>

      <h2 className="mt-6 text-xl font-semibold tracking-tight text-gray-900 sm:text-2xl">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
        {description}
      </p>

    </div>
  );
}