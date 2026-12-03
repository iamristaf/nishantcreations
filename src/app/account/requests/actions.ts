"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v3";
import { getUserSession } from "@/lib/auth/session";
import { isRequestKind, replySchema, supportSchema, userCanReply } from "@/lib/requests/model";
import { notify } from "@/lib/notifications/store";
import { createRequest, findRequest, updateRequest } from "@/lib/requests/store";
import { submissionSchema } from "@/lib/submissionSchema";

const operationId = z.string().uuid();

export async function openSupportTicket(data: unknown, operation: string) {
  const session = await getUserSession();
  if (!session) return { error: "Sign in to open a support ticket." };
  const parsed = supportSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!operationId.safeParse(operation).success) return { error: "Reload the form and try again." };

  try {
    const id = await createRequest(session.user, operation, { kind: "support", status: "open", ...parsed.data });
    revalidatePath("/account/requests");
    await notify("admin", { kind: "ticket", title: "New support ticket", body: `${session.user.name}: ${parsed.data.title}`, href: `/studio-access/inbox/support/${id}` });
    return { id };
  } catch {
    return { error: "The ticket couldn’t be saved. Please try again." };
  }
}

export async function submitManuscript(data: unknown, operation: string) {
  const session = await getUserSession();
  if (!session) return { error: "Sign in to send your story." };
  const parsed = submissionSchema.safeParse(data);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!operationId.safeParse(operation).success || JSON.stringify(parsed.data).length > 65_000) {
    return { error: "Your submission could not be accepted. Check the length of your answers and try again." };
  }

  try {
    const id = await createRequest(session.user, operation, {
      kind: "manuscripts", status: "submitted", title: parsed.data.storyTitle, submission: parsed.data,
    });
    revalidatePath("/account/requests");
    await notify("admin", { kind: "manuscript", title: "New manuscript submission", body: `${session.user.name}: ${parsed.data.storyTitle}`, href: `/studio-access/inbox/manuscripts/${id}` });
    return { id };
  } catch {
    return { error: "Your submission couldn’t be saved. Please try again." };
  }
}

export async function replyToSupportTicket(kind: string, id: string, revision: number, text: string) {
  const session = await getUserSession();
  if (!session) return { error: "Sign in to reply." };
  if (!isRequestKind(kind) || !Number.isSafeInteger(revision) || revision < 0) {
    return { error: "Invalid request." };
  }
  const reply = replySchema.safeParse(text);
  if (!reply.success) return { error: "Write a reply of up to 4,000 characters." };

  try {
    const request = await findRequest(kind, id, session.user.id);
    if (!request || !userCanReply(request.kind, request.status)) {
      return { error: kind === "support" ? "This ticket is unavailable or already resolved." : "Messaging is only open while your manuscript is in review." };
    }
    const saved = await updateRequest(request, revision, request.status, { body: reply.data, sender: "user", createdAt: new Date() });
    if (!saved) return { error: "This conversation changed or reached its reply limit. Refresh before trying again." };
    revalidatePath(`/account/requests/${kind}/${id}`);
    await notify("admin", { kind: "reply", title: `${session.user.name} replied`, body: `${request.title}: ${reply.data}`, href: `/studio-access/inbox/${kind}/${id}` });
    return { saved: true };
  } catch {
    return { error: "The reply couldn’t be saved. Please try again." };
  }
}
