import { getSessionCookie } from "better-auth/cookies";
import { authConfigured } from "@/lib/auth/config";
import { ensureAccountIndexes, getAuth } from "@/lib/auth/server";

export const runtime = "nodejs";

async function handle(request: Request) {
  if (request.method === "GET" && new URL(request.url).pathname === "/api/auth/get-session" &&
      !getSessionCookie(request, { cookiePrefix: "nc" })) {
    return Response.json(null, { headers: { "Cache-Control": "private, no-store" } });
  }
  if (!authConfigured()) {
    return Response.json({ message: "Account services are temporarily unavailable." }, { status: 503 });
  }
  if (request.method === "POST" || new URL(request.url).pathname.startsWith("/api/auth/callback/")) {
    try {
      await ensureAccountIndexes();
    } catch {
      console.error("Account indexes could not be initialized.");
      return Response.json({ message: "Account storage is temporarily unavailable." }, { status: 503 });
    }
  }
  return getAuth().handler(request);
}

export { handle as GET, handle as POST };
