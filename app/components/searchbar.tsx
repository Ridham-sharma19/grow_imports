"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search records...",
}: SearchBarProps) {
  return (
    <div className="relative w-full">

      <Search
        size={18}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 sm:left-4"
      />

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          h-11
          sm:h-12
          w-full
          rounded-xl
          border
          border-gray-200
          bg-gray-50
          pl-10
          pr-10
          sm:pl-11
          sm:pr-11
          text-sm
          text-gray-700
          placeholder:text-gray-400
          shadow-sm
          transition-all
          duration-200
          outline-none
          focus:border-orange-400
          focus:bg-white
          focus:ring-2
          sm:focus:ring-4
          focus:ring-orange-100
        "
      />

      {value && (
        <button
          onClick={() => onChange("")}
          className="
            absolute
            right-2
            sm:right-3
            top-1/2
            -translate-y-1/2
            rounded-full
            p-2
            text-gray-400
            transition-all
            duration-200
            hover:bg-gray-100
            hover:text-gray-700
          "
        >
          <X size={15} />
        </button>
      )}

    </div>
  );
}