import { getStudioSession, getUserSession } from "@/lib/auth/session";
import { isRequestKind } from "@/lib/requests/model";
import { findRequest } from "@/lib/requests/store";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

/** Lightweight read used by the live conversation to pick up new messages and status changes. */
export async function GET(request: Request, { params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  if (!isRequestKind(kind)) return Response.json(null, { status: 404, headers });

  const studio = await getStudioSession();
  const user = studio ? null : await getUserSession();
  if (!studio && !user) return Response.json(null, { status: 401, headers });

  const item = await findRequest(kind, id, studio ? undefined : user!.user.id);
  if (!item) return Response.json(null, { status: 404, headers });

  const known = Number(new URL(request.url).searchParams.get("rev"));
  if (Number.isSafeInteger(known) && known === item.revision) return Response.json({ unchanged: true }, { headers });

  return Response.json({
    revision: item.revision,
    status: item.status,
    replies: item.replies.map((r) => ({ body: r.body, sender: r.sender, createdAt: r.createdAt.toISOString() })),
  }, { headers });
}
