"use client";

import { useState, useEffect } from "react";

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches on client-side mount
  useEffect(() => {
    const saved = localStorage.getItem("recent_weather_searches");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTimeout(() => {
          setRecentSearches(parsed);
        }, 0);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const addRecentSearch = (searchCity: string) => {
    const normalized = searchCity.trim();
    if (!normalized) return;
    const capitalized = normalized
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");

    const updated = [
      capitalized,
      ...recentSearches.filter((c) => c.toLowerCase() !== capitalized.toLowerCase()),
    ].slice(0, 5); // keep max 5 searches

    setRecentSearches(updated);
    localStorage.setItem("recent_weather_searches", JSON.stringify(updated));
  };

  const removeRecentSearch = (targetCity: string) => {
    const updated = recentSearches.filter((c) => c !== targetCity);
    setRecentSearches(updated);
    localStorage.setItem("recent_weather_searches", JSON.stringify(updated));
  };

  const clearAllRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("recent_weather_searches");
  };

  return {
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearAllRecent,
  };
}
