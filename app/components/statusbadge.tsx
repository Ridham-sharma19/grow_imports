"use client";

interface StatusBadgeProps {
  status?: string;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  if (!status) {
    return (
      <span className="inline-flex items-center whitespace-nowrap rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-500 sm:px-3">
        N/A
      </span>
    );
  }

  const styles: Record<
    string,
    {
      bg: string;
      border: string;
      text: string;
      label: string;
    }
  > = {
    GOOD_LEAD_FOLLOW_UP: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-700",
      label: "Good Lead",
    },

    DID_NOT_CONNECT: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      text: "text-amber-700",
      label: "Did Not Connect",
    },

    BAD_LEAD: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-700",
      label: "Bad Lead",
    },

    SALE_DONE: {
      bg: "bg-sky-50",
      border: "border-sky-200",
      text: "text-sky-700",
      label: "Sale Done",
    },
  };

  const style = styles[status] ?? {
    bg: "bg-gray-50",
    border: "border-gray-200",
    text: "text-gray-700",
    label: status,
  };

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide sm:px-3 ${style.bg} ${style.border} ${style.text}`}
    >
      {style.label}
    </span>
  );
}