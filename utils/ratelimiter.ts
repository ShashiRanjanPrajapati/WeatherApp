import { NextRequest, NextResponse } from "next/server";
import { RateLimiterMemory, RateLimiterRes } from "rate-limiter-flexible";
import { getClientIp } from "./ip";

// Configuration defaults
const LIMIT_POINTS = Number(process.env.RATE_LIMIT_POINTS) || 10;
const LIMIT_DURATION = Number(process.env.RATE_LIMIT_DURATION) || 60;
const BLOCK_DURATION = Number(process.env.RATE_LIMIT_BLOCK_DURATION) || 120;

declare global {
  var globalRateLimiter: RateLimiterMemory | undefined;
}

let rateLimiter: RateLimiterMemory;

if (process.env.NODE_ENV === "production") {
  rateLimiter = new RateLimiterMemory({
    points: LIMIT_POINTS,
    duration: LIMIT_DURATION,
    blockDuration: BLOCK_DURATION,
  });
} else {
  // Prevent re-instantiating rate limiter on every hot-reload in local dev mode
  if (!globalThis.globalRateLimiter) {
    globalThis.globalRateLimiter = new RateLimiterMemory({
      points: LIMIT_POINTS,
      duration: LIMIT_DURATION,
      blockDuration: BLOCK_DURATION,
    });
  }
  rateLimiter = globalThis.globalRateLimiter;
}

export interface RateLimitResult {
  isBlocked: boolean;
  headers: Record<string, string>;
  response?: NextResponse;
}

/**
 * Checks the rate limit for the incoming request based on client IP.
 * If the rate limit is exceeded, returns a 429 Too Many Requests response with appropriate headers.
 * Otherwise, returns the rate limit headers to be attached to the successful response.
 */
export async function checkRateLimit(request: NextRequest): Promise<RateLimitResult> {
  const ip = getClientIp(request);
  const key = `rate_limit:${ip}`;

  try {
    const res = await rateLimiter.consume(key, 1);
    
    // Remaining headers for a successful request
    const headers = {
      "X-RateLimit-Limit": LIMIT_POINTS.toString(),
      "X-RateLimit-Remaining": res.remainingPoints.toString(),
      "X-RateLimit-Reset": Math.ceil((Date.now() + res.msBeforeNext) / 1000).toString(),
    };

    return {
      isBlocked: false,
      headers,
    };
  } catch (rejRes) {
    // If rate limit exceeded or blocked
    const res = rejRes as RateLimiterRes;
    const retryAfter = Math.ceil(res.msBeforeNext / 1000);
    
    const headers = {
      "X-RateLimit-Limit": LIMIT_POINTS.toString(),
      "X-RateLimit-Remaining": "0",
      "X-RateLimit-Reset": Math.ceil((Date.now() + res.msBeforeNext) / 1000).toString(),
      "Retry-After": retryAfter.toString(),
    };

    const response = NextResponse.json(
      {
        error: "Too Many Requests",
        message: `Too many requests. You have been temporarily blocked. Please try again in ${retryAfter} seconds.`,
      },
      {
        status: 429,
        headers,
      }
    );

    return {
      isBlocked: true,
      headers,
      response,
    };
  }
}
