import type { APIRoute } from "astro";
import { getClientIp } from "../../lib/get-client-ip";

export const GET: APIRoute = ({ request, clientAddress, url }) => {
  const ip = getClientIp(request, clientAddress);
  const timestamp = new Date().toISOString();
  const userAgent = request.headers.get("user-agent") || "Unknown Device";

  console.log(JSON.stringify({ timestamp, ip, userAgent, path: url.pathname }));

  return new Response(JSON.stringify({ ip, timestamp }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};