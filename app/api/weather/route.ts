import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { checkRateLimit } from "@/utils/ratelimiter";

const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = process.env.WEATHER_BASE_URL || "https://api.openweathermap.org/data/2.5";

if (!API_KEY) {
  console.warn("WARNING: WEATHER_API_KEY environment variable is not defined.");
}

export async function GET(request: NextRequest) {
  // 1. Run rate limiting check
  const rateLimitResult = await checkRateLimit(request);

  // Helper utility to inject rate limit tracking headers to all outgoing responses
  const withRateLimitHeaders = (response: NextResponse) => {
    Object.entries(rateLimitResult.headers).forEach(([key, value]) => {
      response.headers.set(key, value);
    });
    return response;
  };

  // If rate-limited/blocked, return the built 429 response immediately
  if (rateLimitResult.isBlocked && rateLimitResult.response) {
    return rateLimitResult.response;
  }

  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city");
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  const units = searchParams.get("units") || "metric";

  if (!city && (!lat || !lon)) {
    return withRateLimitHeaders(
      NextResponse.json(
        { error: "Query parameter 'city' or coordinates ('lat' and 'lon') are required." },
        { status: 400 }
      )
    );
  }

  try {
    let weatherUrl = "";
    let forecastUrl = "";

    if (city) {
      weatherUrl = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}`;
      forecastUrl = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}`;
    } else {
      weatherUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`;
      forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${units}`;
    }

    // Fetch current weather and forecast in parallel
    const [weatherRes, forecastRes] = await Promise.all([
      axios.get(weatherUrl),
      axios.get(forecastUrl),
    ]);

    return withRateLimitHeaders(
      NextResponse.json({
        current: weatherRes.data,
        forecast: forecastRes.data,
      })
    );
  } catch (error: unknown) {
    let status = 500;
    let message = "Failed to fetch weather data";

    if (axios.isAxiosError(error)) {
      console.error("Error fetching weather data:", error.response?.data || error.message);
      status = error.response?.status || 500;
      message = error.response?.data?.message || error.message;
    } else if (error instanceof Error) {
      console.error("Error fetching weather data:", error.message);
      message = error.message;
    } else {
      console.error("Error fetching weather data:", error);
    }
    
    return withRateLimitHeaders(
      NextResponse.json(
        { error: message },
        { status }
      )
    );
  }
}

