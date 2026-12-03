"use server";

import { revalidatePath } from "next/cache";
import { requireStudioSession } from "@/lib/auth/session";
import { isRequestKind, manuscriptStatuses, requestLabels, replySchema, supportStatuses, type RequestStatus } from "@/lib/requests/model";
import { notify } from "@/lib/notifications/store";
import { findRequest, updateRequest } from "@/lib/requests/store";

export async function reviewRequest(kind: string, id: string, revision: number, status: string, text: string) {
  await requireStudioSession();
  if (!isRequestKind(kind) || !Number.isSafeInteger(revision) || revision < 0 || typeof text !== "string") {
    return { error: "Invalid request update." };
  }
  const statuses: readonly string[] = kind === "support" ? supportStatuses : manuscriptStatuses;
  if (!statuses.includes(status)) return { error: "Choose a valid status." };
  const body = text.trim();
  if (body && !replySchema.safeParse(body).success) return { error: "Keep your reply under 4,000 characters." };

  try {
    const request = await findRequest(kind, id);
    if (!request) return { error: "The request could not be found." };
    const saved = await updateRequest(request, revision, status as RequestStatus, body ? { body, sender: "studio", createdAt: new Date() } : undefined);
    if (!saved) return { error: "The request changed or reached its reply limit. Refresh before saving." };
    revalidatePath(`/studio-access/inbox/${kind}/${id}`);
    const audience = `user:${request.userId}` as const;
    const href = `/account/requests/${kind}/${id}`;
    const noun = kind === "support" ? "ticket" : "manuscript";
    if (status !== request.status) {
      await notify(audience, { kind: "status", title: `Your ${noun} is now “${requestLabels[status as RequestStatus]}”`, body: request.title, href });
    }
    if (body) await notify(audience, { kind: "reply", title: "New reply from Nishant Creations", body, href });
    return { saved: true };
  } catch {
    return { error: "The update couldn’t be saved. Please try again." };
  }
}
