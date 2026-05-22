"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import Button from "@/components/Atoms/Button";

interface RecentSearchesProps {
  searches: string[];
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
  onClear: () => void;
}

export default function RecentSearches({
  searches,
  onSelect,
  onRemove,
  onClear,
}: RecentSearchesProps) {
  if (searches.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mt-1">
      <span className="text-xs text-slate-500 font-semibold mr-1 flex items-center gap-1">
        Recent:
      </span>
      {searches.map((searchCity) => (
        <Button
          key={searchCity}
          variant="none"
          onClick={() => onSelect(searchCity)}
          className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-full text-xs text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1.5 transition-all duration-200 card-shadow"
        >
          {searchCity}
          <span
            onClick={(e) => {
              e.stopPropagation(); // prevent triggering query onSelect
              onRemove(searchCity);
            }}
            className="p-0.5 hover:bg-slate-100 rounded-full text-black hover:text-rose-500 cursor-pointer"
          >
            ×
          </span>
        </Button>
      ))}
      <Button
        variant="ghost"
        onClick={onClear}
        className="text-xs text-black! hover:text-rose-500! cursor-pointer transition-colors font-semibold flex items-center gap-1 ml-auto p-1.5"
        title="Clear all history"
      >
        <Trash2 size={12} />
        Clear
      </Button>
    </div>
  );
}
