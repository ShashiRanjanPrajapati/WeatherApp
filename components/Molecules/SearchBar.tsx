"use client";

import React, { useState } from "react";
import { Search, MapPin } from "lucide-react";
import Button from "@/components/Atoms/Button";
import Spinner from "@/components/Atoms/Spinner";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onGeolocation: () => void;
  geolocating: boolean;
}

export default function SearchBar({
  onSearch,
  onGeolocation,
  geolocating,
}: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchQuery("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-black"
          size={18}
        />
        <input
          type="text"
          placeholder="Search for a city (e.g. Tokyo, Paris, California)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 
          focus:ring-blue-500/20 outline-none text-slate-800 pl-12 pr-4 py-3.5 rounded-[10px]! text-sm 
          placeholder-slate-400 transition-all duration-300"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        className="font-bold bg-orange-500 hover:bg-orange-700! cursor-pointer rounded-[10px]!"
      >
        Search
      </Button>
      <Button
        type="button"
        variant="none"
        onClick={onGeolocation}
        disabled={geolocating}
        className="p-3.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-[10px] text-black cursor-pointer 
        hover:text-slate-800 transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
        title="Use current location"
      >
        {geolocating ? (
          <Spinner className="text-blue-500" size={20} />
        ) : (
          <MapPin size={20} />
        )}
      </Button>
    </form>
  );
}
