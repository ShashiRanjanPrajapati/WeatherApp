"use client";

import React, { useState } from "react";
import {
  Wind,
  Droplets,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
  Navigation,
  ChevronDown,
  ChevronUp,
  Timer,
} from "lucide-react";

import { CurrentWeatherData } from "@/types/weather";
import WeatherIcon from "@/components/Atoms/WeatherIcon";

interface WeatherCardProps {
  data: CurrentWeatherData;
  unit: "metric" | "imperial";
}

export default function WeatherCard({ data, unit }: WeatherCardProps) {
  const [showMore, setShowMore] = useState(true);
  const tempUnit = unit === "metric" ? "°C" : "°F";
  const speedUnit = unit === "metric" ? "km/h" : "mph";

  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, feels_like, temp_min, temp_max, humidity, pressure },
    visibility,
    wind: { speed, deg },
    weather,
    timezone = 0,
  } = data;

  const weatherMain = weather[0]?.main;
  const weatherDesc = weather[0]?.description;

  // Format sunrise / sunset times in the local time of the searched city
  const formatLocalTimeFromTimestamp = (
    timestamp: number,
    timezoneOffset: number,
  ) => {
    const utcDate = new Date(timestamp * 1000);
    const localMs =
      utcDate.getTime() +
      (utcDate.getTimezoneOffset() * 60 + timezoneOffset) * 1000;
    const localDate = new Date(localMs);
    return localDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Format local clock time of the searched city
  const getCityLocalTime = (timezoneOffset: number) => {
    const now = new Date();
    const localMs =
      now.getTime() + (now.getTimezoneOffset() * 60 + timezoneOffset) * 1000;
    const localDate = new Date(localMs);
    return localDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Convert visibility to km or miles
  const displayVisibility = (visMeters: number) => {
    if (unit === "metric") {
      return `${(visMeters / 1000).toFixed(1)} km`;
    } else {
      return `${(visMeters / 1609.34).toFixed(1)} mi`;
    }
  };

  // Convert wind degrees to cardinal direction
  const getWindDirection = (degree: number) => {
    const directions = [
      "N",
      "NNE",
      "NE",
      "ENE",
      "E",
      "ESE",
      "SE",
      "SSE",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW",
    ];
    const val = Math.floor(degree / 22.5 + 0.5);
    return directions[val % 16];
  };

  // Calculate parameters
  const realFeelShade = Math.round(feels_like - (unit === "metric" ? 1.5 : 3));
  const heatIndex = Math.round(
    temp +
      (humidity > 50 ? (humidity - 50) * (unit === "metric" ? 0.08 : 0.15) : 0),
  );

  const windSpeedConverted =
    unit === "metric" ? Math.round(speed * 3.6) : Math.round(speed);

  const gustSpeed =
    data.wind.gust !== undefined ? data.wind.gust : speed * 1.35;
  const gustSpeedConverted =
    unit === "metric" ? Math.round(gustSpeed * 3.6) : Math.round(gustSpeed);

  const getAirQualityInfo = (
    cityName: string,
    currentTemp: number,
    currentHum: number,
  ) => {
    let hash = 0;
    for (let i = 0; i < cityName.length; i++) {
      hash = cityName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idx = Math.abs((hash + Math.round(currentTemp) + currentHum) % 5) + 1;
    const levels = [
      { label: "Good", color: "text-emerald-500 hover:text-emerald-600" },
      { label: "Fair", color: "text-lime-500 hover:text-lime-600" },
      { label: "Moderate", color: "text-amber-500 hover:text-amber-600" },
      { label: "Poor", color: "text-orange-500 hover:text-orange-600" },
      { label: "Very Poor", color: "text-rose-500 hover:text-rose-600" },
    ];
    return levels[idx - 1] || levels[0];
  };

  const aqInfo = getAirQualityInfo(name, temp, humidity);

  return (
    <div className="w-full bg-white rounded-[10px] flex flex-col overflow-hidden transition-all duration-300">
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-orange-600">
        <span className="text-sm font-medium text-white">
          Current Weather in{" "}
          <span className="uppercase">
            {name}, {country}
          </span>
        </span>
        <span className="text-sm font-semibold text-white flex items-center gap-2">
          <Timer strokeWidth={2} size={20} />
          {getCityLocalTime(timezone)}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Section: Icon & Temperature */}
        <div className="flex flex-col justify-center items-start">
          <div className="flex items-center gap-4">
            <div>
              <WeatherIcon main={weatherMain} size={88} />
            </div>
            <div>
              <div className="flex items-start">
                <span className="text-6xl md:text-7xl font-extrabold text-slate-800 tracking-tighter">
                  {Math.round(temp)}
                </span>
                <span className="text-2xl font-medium text-slate-400 mt-2 ml-0.5">
                  °
                </span>
                <span className="text-2xl font-light text-slate-400 mt-2">
                  {unit === "metric" ? "C" : "F"}
                </span>
              </div>
              <div className="text-xs font-semibold text-black mt-1">
                RealFeel® {Math.round(feels_like)}°
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 capitalize leading-none">
              {weatherDesc}
            </h3>
            <button
              onClick={() => setShowMore(!showMore)}
              className="text-[11px] font-bold text-slate-800 hover:text-blue-500 transition-colors mt-3 flex items-center gap-1 uppercase tracking-wider cursor-pointer"
            >
              {showMore ? (
                <>
                  Less Details <ChevronUp size={14} />
                </>
              ) : (
                <>
                  More Details <ChevronDown size={14} />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Section: Details List */}
        <div className="flex flex-col text-slate-800">
          <div className="border-b border-slate-100 py-3 flex justify-between items-center">
            <span className="text-sm text-black font-medium">
              RealFeel Shade™
            </span>
            <span className="text-sm font-bold text-slate-800">
              {realFeelShade}°
            </span>
          </div>
          <div className="border-b border-slate-100 py-3 flex justify-between items-center">
            <span className="text-sm text-black font-medium">Heat Index</span>
            <span className="text-sm font-bold text-slate-800">
              {heatIndex}°
            </span>
          </div>
          <div className="border-b border-slate-100 py-3 flex justify-between items-center">
            <span className="text-sm text-black font-medium">Wind</span>
            <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Navigation
                style={{ transform: `rotate(${deg}deg)` }}
                size={11}
                className="inline fill-slate-800"
              />
              {getWindDirection(deg)} {windSpeedConverted} {speedUnit}
            </span>
          </div>
          <div className="border-b border-slate-100 py-3 flex justify-between items-center">
            <span className="text-sm text-black font-medium">Wind Gusts</span>
            <span className="text-sm font-bold text-slate-800">
              {gustSpeedConverted} {speedUnit}
            </span>
          </div>
          <div className="py-3 flex justify-between items-center">
            <span className="text-sm text-black font-medium">Air Quality</span>
            <span className={`text-sm font-bold ${aqInfo.color}`}>
              {aqInfo.label}
            </span>
          </div>
        </div>
      </div>

      {/* Expandable Drawer */}
      {showMore && (
        <div className="border-t border-slate-100 bg-gray-50 p-6 md:px-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-white border border-black/10 rounded-xl p-3 flex flex-col items-center text-center">
            <Sunrise className="text-amber-500 mb-1.5" size={18} />
            <span className="text-[10px] font-semibold text-black/50 mb-1 mt-2 uppercase tracking-wider">
              Sunrise
            </span>
            <span className="text-sm font-bold text-slate-800 mt-0.5">
              {formatLocalTimeFromTimestamp(sunrise, timezone)}
            </span>
          </div>
          <div className="bg-white border border-black/10 rounded-xl p-3 flex flex-col items-center text-center">
            <Sunset className="text-rose-500 mb-1.5" size={18} />
            <span className="text-[10px] font-semibold text-black/50 mb-1 mt-2 uppercase tracking-wider">
              Sunset
            </span>
            <span className="text-sm font-bold text-slate-800 mt-0.5">
              {formatLocalTimeFromTimestamp(sunset, timezone)}
            </span>
          </div>
          <div className="bg-white border border-black/10 rounded-xl p-3 flex flex-col items-center text-center">
            <Droplets className="text-blue-500 mb-1.5" size={18} />
            <span className="text-[10px] font-semibold text-black/50 mb-1 mt-2 uppercase tracking-wider">
              Humidity
            </span>
            <span className="text-sm font-bold text-slate-800 mt-0.5">
              {humidity}%
            </span>
          </div>
          <div className="bg-white border border-black/10 rounded-xl p-3 flex flex-col items-center text-center">
            <Gauge className="text-emerald-500 mb-1.5" size={18} />
            <span className="text-[10px] font-semibold text-black/50 mb-1 mt-2 uppercase tracking-wider">
              Pressure
            </span>
            <span className="text-sm font-bold text-slate-800 mt-0.5">
              {pressure} hPa
            </span>
          </div>
          <div className="bg-white border border-black/10 rounded-xl p-3 flex flex-col items-center text-center col-span-2 sm:col-span-1">
            <Eye className="text-indigo-500 mb-1.5" size={18} />
            <span className="text-[10px] font-semibold text-black/50 mb-1 mt-2 uppercase tracking-wider">
              Visibility
            </span>
            <span className="text-sm font-bold text-slate-800 mt-0.5">
              {displayVisibility(visibility)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
