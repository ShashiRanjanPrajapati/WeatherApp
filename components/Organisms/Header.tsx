"use client";

import React from "react";
import { CloudSun } from "lucide-react";
import UnitToggle from "@/components/Molecules/UnitToggle";
import Button from "@/components/Atoms/Button";
import Spinner from "@/components/Atoms/Spinner";

interface HeaderProps {
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function Header({
  unit,
  setUnit,
  onRefresh,
  isRefreshing,
}: HeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200/80 pb-6 w-full">
      <div className="flex items-center gap-3 text-slate-800">
        <div className="p-2.5 bg-orange-500/10 rounded-2xl border border-orange-500/10">
          <CloudSun className="text-orange-500 animate-pulse" size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-orange-500">
            Aura Weather
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Real-time Sky Reports & Forecasts
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <UnitToggle unit={unit} onChange={setUnit} />

        <Button
          variant="none"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2.5 bg-white border cursor-pointer border-slate-200 hover:bg-slate-50 rounded-2xl text-slate-500 hover:text-slate-800 card-shadow transition-all duration-200"
          title="Refresh Weather"
        >
          <Spinner
            animate={isRefreshing}
            className={isRefreshing ? "text-blue-500" : "text-slate-400"}
            size={20}
          />
        </Button>
      </div>
    </header>
  );
}
