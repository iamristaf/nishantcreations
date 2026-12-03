import { authConfigured } from "@/lib/auth/config";
import { ensureAccountIndexes, getAuth } from "@/lib/auth/server";

export const runtime = "nodejs";

const studioRoutes = new Set(["POST sign-in/email", "POST sign-out", "GET get-session"]);

async function handle(request: Request, { params }: { params: Promise<{ all: string[] }> }) {
  const { all } = await params;
  if (!studioRoutes.has(`${request.method} ${all.join("/")}`)) {
    return new Response(null, { status: 404 });
  }
  if (!authConfigured()) {
    return Response.json({ message: "Studio sign-in is temporarily unavailable." }, { status: 503 });
  }
  if (request.method === "POST") {
    try {
      await ensureAccountIndexes();
    } catch {
      console.error("Account indexes could not be initialized.");
      return Response.json({ message: "Studio account storage is temporarily unavailable." }, { status: 503 });
    }
  }
  return getAuth("studio").handler(request);
}

export { handle as GET, handle as POST };
