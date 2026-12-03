import { getStudioSession, getUserSession } from "@/lib/auth/session";
import { listNotifications, markNotificationsRead, type Audience } from "@/lib/notifications/store";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

async function resolve(audience: string): Promise<Audience | null> {
  if (audience === "admin") return await getStudioSession() ? "admin" : null;
  if (audience === "user") {
    const session = await getUserSession();
    return session ? `user:${session.user.id}` : null;
  }
  return null;
}

export async function GET(_request: Request, { params }: { params: Promise<{ audience: string }> }) {
  const target = await resolve((await params).audience);
  if (!target) return Response.json({ unread: 0, items: [] }, { status: 401, headers });
  return Response.json(await listNotifications(target), { headers });
}

export async function POST(request: Request, { params }: { params: Promise<{ audience: string }> }) {
  const target = await resolve((await params).audience);
  if (!target) return Response.json({ ok: false }, { status: 401, headers });
  const body = await request.json().catch(() => null) as { ids?: unknown; all?: unknown } | null;
  const ids = Array.isArray(body?.ids) && body.ids.every((id) => typeof id === "string") ? body.ids as string[] : null;
  if (body?.all === true) await markNotificationsRead(target, "all");
  else if (ids) await markNotificationsRead(target, ids.slice(0, 50));
  else return Response.json({ ok: false }, { status: 400, headers });
  return Response.json({ ok: true }, { headers });
}
