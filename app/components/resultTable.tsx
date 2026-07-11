"use client";

import type { CRMRecord } from "@/types/crm";
import StatusBadge from "./statusbadge";

interface ResultTableProps {
  rows: CRMRecord[];
}

export default function ResultTable({
  rows,
}: ResultTableProps) {
  if (!rows || rows.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center shadow-sm sm:py-16">
        <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
          No CRM Records Found
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          AI couldn't extract any valid CRM records from the uploaded CSV.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-8 sm:mt-10">

      {/* Header */}

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
            Extracted CRM Records
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            AI successfully mapped these records into GrowEasy CRM format.
          </p>

        </div>

        <div className="flex w-full items-center justify-center rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 sm:w-auto">

          <span className="text-sm text-gray-600">
            Imported
          </span>

          <span className="ml-2 font-semibold text-orange-600">
            {rows.length}
          </span>

          <span className="ml-1 text-sm text-gray-600">
            records
          </span>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="max-h-[560px] overflow-auto">

          <table className="min-w-[1700px] w-full border-collapse">

            <thead className="sticky top-0 z-20 bg-gray-50">

              <tr>

                {[
                  "#",
                  "Created At",
                  "Name",
                  "Email",
                  "Country Code",
                  "Mobile",
                  "Company",
                  "City",
                  "State",
                  "Country",
                  "Lead Owner",
                  "CRM Status",
                  "CRM Note",
                  "Data Source",
                  "Possession Time",
                  "Description",
                ].map((header) => (
                  <th
                    key={header}
                    className="whitespace-nowrap border-b border-gray-200 px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-600 sm:px-6 sm:py-4 sm:text-xs"
                  >
                    {header}
                  </th>
                ))}

              </tr>

            </thead>

            <tbody>

              {rows.map((record, index) => (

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

                  <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.created_at || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.name || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.email || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.country_code || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.mobile_without_country_code || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.company || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.city || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.state || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.country || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.lead_owner || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 sm:px-6 sm:py-4">
                    <StatusBadge status={record.crm_status} />
                  </td>

                  <td className="min-w-[280px] px-3 py-3 text-xs text-gray-700 sm:min-w-[320px] sm:px-6 sm:py-4 sm:text-sm">
                    {record.crm_note || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.data_source || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="px-3 py-3 text-xs text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                    {record.possession_time || (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>

                  <td className="min-w-[240px] px-3 py-3 text-xs text-gray-700 sm:min-w-[280px] sm:px-6 sm:py-4 sm:text-sm">
                    {record.description || (
                      <span className="text-gray-300">—</span>
                    )}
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