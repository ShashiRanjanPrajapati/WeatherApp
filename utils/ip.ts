import { NextRequest } from "next/server";

export function getClientIp(request: NextRequest): string {
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) {
    const clientIp = xForwardedFor.split(",")[0].trim();
    if (clientIp) return clientIp;
  }

  const xRealIp = request.headers.get("x-real-ip");
  if (xRealIp) return xRealIp;

  const requestIp = (request as { ip?: string }).ip;
  if (requestIp) {
    return requestIp;
  }

  return "127.0.0.1";
}
