"use client";

interface SkippedRecord {
  record: unknown;
  reason: string;
}

interface Props {
  rows: SkippedRecord[];
}

export default function SkippedRecordsTable({
  rows,
}: Props) {
  if (!rows || rows.length === 0) {
    return null;
  }

  return (
    <section className="mt-8 sm:mt-10">

      {/* Header */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
            Skipped Records
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            These records could not be processed by the AI.
          </p>

        </div>

        <div className="flex w-full items-center justify-center rounded-lg border border-red-200 bg-red-50 px-4 py-2 sm:w-auto">

          <span className="text-sm text-gray-600">
            Skipped
          </span>

          <span className="ml-2 font-semibold text-red-600">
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

          <table className="min-w-[700px] w-full border-collapse">

            <thead className="sticky top-0 z-20 bg-gray-50">

              <tr>

                <th className="border-b border-gray-200 px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-600 sm:px-6 sm:py-4 sm:text-xs">
                  #
                </th>

                <th className="border-b border-gray-200 px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-600 sm:px-6 sm:py-4 sm:text-xs">
                  Reason
                </th>

                <th className="border-b border-gray-200 px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-600 sm:px-6 sm:py-4 sm:text-xs">
                  Original Record
                </th>

              </tr>

            </thead>

            <tbody>

              {rows.map((item, index) => (

                <tr
                  key={index}
                  className={`transition-colors hover:bg-orange-50 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50/40"
                  }`}
                >

                  <td className="px-3 py-3 text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                    {index + 1}
                  </td>

                  <td className="px-3 py-3 sm:px-6 sm:py-4">

                    <span className="inline-flex rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700 sm:px-3">
                      {item.reason}
                    </span>

                  </td>

                  <td className="px-3 py-3 sm:px-6 sm:py-4">

                    <pre className="max-h-56 overflow-auto rounded-xl border border-gray-200 bg-gray-50 p-3 text-[11px] leading-5 text-gray-700 sm:p-4 sm:text-xs sm:leading-6">
{JSON.stringify(item.record, null, 2)}
                    </pre>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}