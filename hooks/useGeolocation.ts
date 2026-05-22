"use client";

import { useState } from "react";

interface GeolocationProps {
  onSuccess: (lat: number, lon: number) => void;
}

export function useGeolocation({ onSuccess }: GeolocationProps) {
  const [geolocating, setGeolocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleGeolocation = () => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser");
      return;
    }

    setGeolocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onSuccess(position.coords.latitude, position.coords.longitude);
        setGeolocating(false);
      },
      (err) => {
        console.error(err);
        setGeoError(
          err.code === 1
            ? "Permission denied. Please search manually or enable location access."
            : "Unable to retrieve your location"
        );
        setGeolocating(false);
      },
      { timeout: 10000 }
    );
  };

  return {
    geolocating,
    geoError,
    setGeoError,
    handleGeolocation,
  };
}
