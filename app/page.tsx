"use client";

import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useRecentSearches } from "@/hooks/useRecentSearches";
import { useGeolocation } from "@/hooks/useGeolocation";
import Header from "@/components/Organisms/Header";
import SearchBar from "@/components/Molecules/SearchBar";
import RecentSearches from "@/components/Molecules/RecentSearches";
import WeatherCard from "@/components/Organisms/WeatherCard";
import ForecastCard from "@/components/Organisms/ForecastCard";
import Spinner from "@/components/Atoms/Spinner";
import Button from "@/components/Atoms/Button";

export default function Home() {
  const [city, setCity] = useState("London");
  const [lat, setLat] = useState<number | null>(null);
  const [lon, setLon] = useState<number | null>(null);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  // Hooks
  const {
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearAllRecent,
  } = useRecentSearches();

  const { geolocating, geoError, setGeoError, handleGeolocation } =
    useGeolocation({
      onSuccess: (latitude, longitude) => {
        setCity(""); // clear city name so lat/lon takes precedence
        setLat(latitude);
        setLon(longitude);
      },
    });

  const { data, isLoading, error, refetch, isFetching } = useWeather({
    city,
    lat,
    lon,
    unit,
  });

  // Handle Search Submission
  const handleSearch = (searchCity: string) => {
    setLat(null);
    setLon(null);
    setCity(searchCity);
    addRecentSearch(searchCity);
    setGeoError(null);
  };

  // Handle Recent Search Click
  const handleSelectRecent = (searchCity: string) => {
    setLat(null);
    setLon(null);
    setCity(searchCity);
    setGeoError(null);
  };

  return (
    <main className="flex-1 w-full bg-[#eef2f6] min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start">
      <div className="w-full max-w-4xl flex flex-col gap-8">
        {/* Header Section */}
        <Header
          unit={unit}
          setUnit={setUnit}
          onRefresh={refetch}
          isRefreshing={isFetching || isLoading}
        />

        {/* Search & Actions Bar */}
        <section className="flex flex-col gap-3">
          <SearchBar
            onSearch={handleSearch}
            onGeolocation={handleGeolocation}
            geolocating={geolocating}
          />

          {/* Error Message from Geolocation or Api */}
          {geoError && (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-2xl p-4 text-rose-600 text-xs font-semibold animate-pulse">
              <AlertCircle size={16} />
              <span>{geoError}</span>
            </div>
          )}

          {/* Recent Searches Tags */}
          <RecentSearches
            searches={recentSearches}
            onSelect={handleSelectRecent}
            onRemove={removeRecentSearch}
            onClear={clearAllRecent}
          />
        </section>

        {/* Dashboard Main Content */}
        <section className="flex-1 min-h-[400px] flex flex-col justify-start">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-slate-500 gap-3">
              <Spinner className="w-12 h-12 text-blue-500" size={48} />
              <p className="font-semibold text-sm animate-pulse">
                Fetching sky telemetry...
              </p>
            </div>
          ) : error ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-4 card-shadow">
              <div className="p-4 bg-rose-50 rounded-2xl text-rose-500 border border-rose-100">
                <AlertCircle size={40} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Weather Report Failed
                </h3>
                <p className="text-slate-500 text-sm mt-1">{error.message}</p>
              </div>
              <Button
                variant="primary"
                onClick={() => refetch()}
                className="mt-2 px-5 py-2.5 text-xs font-bold"
              >
                Try Again
              </Button>
            </div>
          ) : data ? (
            <div className="flex flex-col gap-8 animate-fade-in">
              <WeatherCard data={data.current} unit={unit} />
              <ForecastCard data={data.forecast} unit={unit} />
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500 py-20 font-medium">
              <p>Type in a city or request local location access to begin.</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-400 border-t border-slate-200/80 pt-6 mt-8 font-medium">
          Powered by Next.js, Tailwind CSS v4, and OpenWeatherMap. Made with ❤️
        </footer>
      </div>
    </main>
  );
}
