"use client";

import { useQuery } from "@tanstack/react-query";
import { WeatherResponse } from "@/types/weather";

interface UseWeatherProps {
  city: string;
  lat: number | null;
  lon: number | null;
  unit: "metric" | "imperial";
}

export function useWeather({ city, lat, lon, unit }: UseWeatherProps) {
  return useQuery<WeatherResponse, Error>({
    queryKey: ["weather", { city, lat, lon, unit }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (city) {
        params.append("city", city);
      } else if (lat !== null && lon !== null) {
        params.append("lat", lat.toString());
        params.append("lon", lon.toString());
      } else {
        throw new Error("No city or coordinates provided");
      }
      params.append("units", unit);

      const response = await fetch(`/api/weather?${params.toString()}`);
      if (!response.ok) {
        const errData = await response.json().catch(() => ({ error: "City not found" }));
        throw new Error(errData.message || errData.error || "Failed to fetch weather data");
      }
      return response.json();
    },
    enabled: !!city || (lat !== null && lon !== null),
  });
}
