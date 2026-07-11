"use client";

interface PreviewTableProps {
  rows: Record<string, unknown>[];
}

const PREVIEW_LIMIT = 20;

export default function PreviewTable({
  rows,
}: PreviewTableProps) {
  if (!rows.length) return null;

  const headers = Object.keys(rows[0]);
  const previewRows = rows.slice(0, PREVIEW_LIMIT);

  return (
    <section className="mt-8 sm:mt-10">

      {/* Header */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
            CSV Preview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Review your uploaded data before importing.
          </p>

        </div>

        <div className="flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 sm:w-auto">

          <span className="text-sm text-gray-600">
            Showing
          </span>

          <span className="mx-1 font-semibold text-gray-900">
            {previewRows.length}
          </span>

          <span className="text-sm text-gray-600">
            of
          </span>

          <span className="ml-1 font-semibold text-orange-600">
            {rows.length}
          </span>

          <span className="ml-1 text-sm text-gray-600">
            records
          </span>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="max-h-[520px] overflow-auto">

          <table className="min-w-max w-full border-collapse">

            <thead className="sticky top-0 z-20 bg-gray-50">

              <tr>

                {headers.map((header) => (

                  <th
                    key={header}
                    className="whitespace-nowrap border-b border-gray-200 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 sm:px-6 sm:py-4"
                  >
                    {header}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {previewRows.map((row, rowIndex) => (

                <tr
                  key={rowIndex}
                  className={`transition-colors hover:bg-orange-50 ${
                    rowIndex % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50/40"
                  }`}
                >

                  {headers.map((header) => (

                    <td
                      key={header}
                      className="max-w-[180px] whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:max-w-[260px] sm:px-6 sm:py-4 sm:text-sm"
                    >
                      {row[header] !== undefined &&
                      row[header] !== null &&
                      String(row[header]).trim() !== "" ? (
                        String(row[header])
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                  ))}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {rows.length > PREVIEW_LIMIT && (

        <div className="mt-4 rounded-lg border border-orange-100 bg-orange-50 px-4 py-3">

          <p className="text-sm leading-6 text-orange-700">
            Only the first{" "}
            <span className="font-semibold">
              {PREVIEW_LIMIT}
            </span>{" "}
            rows are shown for preview. The complete CSV will be processed during
            import.
          </p>

        </div>

      )}

    </section>
  );
}