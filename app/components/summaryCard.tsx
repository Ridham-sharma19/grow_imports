"use client";

import {
  Database,
  CheckCircle2,
  XCircle,
  TrendingUp,
} from "lucide-react";

interface SummaryCardsProps {
  imported: number;
  skipped: number;
}

export default function SummaryCards({
  imported,
  skipped,
}: SummaryCardsProps) {
  const total = imported + skipped;

  const successRate =
    total === 0
      ? 0
      : Math.round((imported / total) * 100);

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
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-700",
    },
    {
      title: "Skipped",
      value: skipped,
      icon: XCircle,
      iconBg: "bg-red-100",
      iconColor: "text-red-700",
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      icon: TrendingUp,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-700",
    },
  ];

  return (
    <section className="space-y-5">

      {/* Header */}

      <div>

        <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
          Import Summary
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          AI extraction and CRM import results.
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-5
                sm:p-6
                shadow-sm
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:shadow-md
              "
            >
              <div className="flex items-start justify-between gap-4">

                <div className="min-w-0 flex-1">

                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
                    {card.value}
                  </h3>

                </div>

                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${card.iconBg}`}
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

    </section>
  );
}