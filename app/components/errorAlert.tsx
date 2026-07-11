"use client";

import {
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

type AlertType = "success" | "error" | "warning" | "info";

interface ErrorAlertProps {
  type?: AlertType;
  title: string;
  message: string;
  onClose?: () => void;
}

export default function ErrorAlert({
  type = "error",
  title,
  message,
  onClose,
}: ErrorAlertProps) {
  const styles = {
    success: {
      container: "border-green-200 bg-green-50",
      icon: (
        <CheckCircle2
          className="h-5 w-5 text-green-600"
          strokeWidth={2}
        />
      ),
      title: "text-green-900",
      message: "text-green-700",
    },

    error: {
      container: "border-red-200 bg-red-50",
      icon: (
        <AlertCircle
          className="h-5 w-5 text-red-600"
          strokeWidth={2}
        />
      ),
      title: "text-red-900",
      message: "text-red-700",
    },

    warning: {
      container: "border-amber-200 bg-amber-50",
      icon: (
        <AlertTriangle
          className="h-5 w-5 text-amber-600"
          strokeWidth={2}
        />
      ),
      title: "text-amber-900",
      message: "text-amber-700",
    },

    info: {
      container: "border-blue-200 bg-blue-50",
      icon: (
        <Info
          className="h-5 w-5 text-blue-600"
          strokeWidth={2}
        />
      ),
      title: "text-blue-900",
      message: "text-blue-700",
    },
  };

  const style = styles[type];

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-4 py-4 shadow-sm transition-all sm:gap-4 sm:px-5 ${style.container}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
        {style.icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3
          className={`text-sm font-semibold leading-6 sm:text-base ${style.title}`}
        >
          {title}
        </h3>

        <p
          className={`mt-1 text-sm leading-6 break-words ${style.message}`}
        >
          {message}
        </p>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="shrink-0 rounded-lg p-2 text-gray-400 transition-colors duration-200 hover:bg-white hover:text-gray-700"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}