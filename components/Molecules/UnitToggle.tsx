"use client";

import React from "react";
import Button from "@/components/Atoms/Button";

interface UnitToggleProps {
  unit: "metric" | "imperial";
  onChange: (unit: "metric" | "imperial") => void;
}

export default function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-[10px] p-1.5 flex card-shadow">
      <Button
        variant="none"
        onClick={() => onChange("metric")}
        className={`px-3 py-1.5 rounded-[7px] cursor-pointer text-sm font-bold transition-all duration-300 ${
          unit === "metric"
            ? "bg-orange-600 text-white shadow-md shadow-orange-600/10"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        Metric (°C)
      </Button>
      <Button
        variant="none"
        onClick={() => onChange("imperial")}
        className={`px-3 py-1.5 rounded-[7px] cursor-pointer text-sm font-bold transition-all duration-300 ${
          unit === "imperial"
            ? "bg-orange-600 text-white shadow-md shadow-orange-600/10"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        Imperial (°F)
      </Button>
    </div>
  );
}
