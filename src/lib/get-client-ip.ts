export function getClientIp(request: Request, fallbackAddress?: string): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  let ip = fallbackAddress ?? "Unknown";
  if (ip.startsWith("::ffff:")) {
    ip = ip.slice(7);
  }
  return ip;
}