"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  FileSpreadsheet,
  Trash2,
} from "lucide-react";

type UploadZoneProps = {
  file: File |null;
  onFileSelect: (file: File) => void;
  onRemove: () => void;
};

export default function UploadZone({
  file,
  onFileSelect,
  onRemove,
}: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
  } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "text/csv": [".csv"],
    },
  });

  return (
    <section className="mt-8 sm:mt-10">
      <div
        {...getRootProps()}
        className={`
          group
          cursor-pointer
          rounded-2xl
          sm:rounded-3xl
          border
          border-slate-200
          bg-white
          p-6
          sm:p-10
          lg:p-12
          shadow-sm
          transition-all
          duration-300
          ${
            isDragActive
              ? "border-black bg-slate-50 shadow-lg"
              : "hover:border-slate-300 hover:shadow-md"
          }
        `}
      >
        <input {...getInputProps()} />

        {!file ? (
          <div className="flex flex-col items-center text-center">

            <div
              className={`
                flex
                h-16
                w-16
                sm:h-20
                sm:w-20
                items-center
                justify-center
                rounded-full
                bg-slate-100
                transition-all
                duration-300
                ${
                  isDragActive
                    ? "scale-105 bg-slate-200"
                    : "group-hover:bg-slate-200"
                }
              `}
            >
              <UploadCloud
                className="h-7 w-7 text-slate-700 sm:h-9 sm:w-9"
              />
            </div>

            <h3 className="mt-6 text-xl font-semibold text-slate-900 sm:mt-8 sm:text-2xl">
              Upload CSV File
            </h3>

            <p className="mt-3 max-w-md px-2 text-sm leading-6 text-slate-500">
              Drag & drop your CSV here or browse from your
              computer. Our AI will intelligently map your
              data into CRM fields.
            </p>

            <button
              type="button"
              className="mt-7 rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-black"
            >
              Browse Files
            </button>

            <p className="mt-5 text-xs text-slate-400">
              Supports CSV files up to 10 MB
            </p>

          </div>
        ) : (
          <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div className="flex min-w-0 items-center gap-4 sm:gap-5">

              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-100 sm:h-14 sm:w-14 sm:rounded-2xl">
                <FileSpreadsheet className="h-6 w-6 text-emerald-600 sm:h-7 sm:w-7" />
              </div>

              <div className="min-w-0">

                <h4 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                  {file.name}
                </h4>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {(file.size / 1024).toFixed(2)} KB
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="self-end rounded-xl p-3 text-slate-500 transition hover:bg-red-50 hover:text-red-600 sm:self-auto"
            >
              <Trash2 className="h-5 w-5" />
            </button>

          </div>
        )}
      </div>
    </section>
  );
}