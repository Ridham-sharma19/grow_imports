"use client";

import {
  CheckCircle2,
  XCircle,
  Database,
  Clock,
  TrendingUp,
} from "lucide-react";

interface ImportSummaryProps {
  total: number;
  imported: number;
  skipped: number;
  processingTime?: number;
}

export default function ImportSummary({
  total,
  imported,
  skipped,
  processingTime = 0,
}: ImportSummaryProps) {
  const successRate =
    total === 0
      ? 0
      : Number(((imported / total) * 100).toFixed(1));

  const cards = [
    {
      title: "Total Records",
      value: total,
      icon: Database,
      iconBg: "bg-slate-100",
      iconColor: "text-slate-700",
    },
    {
      title: "Imported",
      value: imported,
      icon: CheckCircle2,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Skipped",
      value: skipped,
      icon: XCircle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      icon: TrendingUp,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Heading */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          Import Summary
        </h2>

        <p className="mt-1 text-sm leading-6 text-gray-500">
          Overview of your AI-powered CRM import.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
            >
              <div className="flex items-start justify-between">

                <div className="min-w-0">

                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="mt-2 break-words text-2xl font-semibold text-gray-900 sm:mt-3 sm:text-3xl">
                    {card.value}
                  </h3>

                </div>

                <div
                  className={`ml-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${card.iconBg}`}
                >
                  <Icon
                    className={`h-5 w-5 ${card.iconColor}`}
                  />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Processing Time */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-orange-100">
            <Clock className="h-5 w-5 text-orange-600" />
          </div>

          <div>
            <h3 className="font-medium text-gray-900">
              Processing Time
            </h3>

            <p className="text-sm text-gray-500">
              Total AI processing duration
            </p>
          </div>

        </div>

        <div className="mt-5 sm:mt-6">

          <p className="flex flex-wrap items-end gap-1 text-3xl font-semibold text-gray-900 sm:text-4xl">
            <span>{processingTime.toFixed(2)}</span>

            <span className="text-base font-medium text-gray-500 sm:text-lg">
              sec
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}