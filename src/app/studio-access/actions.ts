"use server";

import { z } from "zod/v3";
import { requireStudioSession } from "@/lib/auth/session";
import { isContentKey } from "@/lib/content/definitions";
import { saveContent } from "@/lib/content/server";

export async function publishContent(key: string, revision: number, text: string, reset = false) {
  const session = await requireStudioSession();
  if (!isContentKey(key) || !Number.isSafeInteger(revision) || revision < 0 || typeof text !== "string" ||
      text.length > 200_000 || typeof reset !== "boolean") {
    return { error: "Invalid content update." };
  }

  try {
    const value: unknown = reset ? undefined : JSON.parse(text);
    const saved = await saveContent(key, revision, value, session.user.id, reset);
    if (!saved) return { error: "This content was changed by another session. Reload before publishing." };
    return { saved: { revision: saved.revision, text: JSON.stringify(saved.value, null, 2), updatedAt: saved.updatedAt } };
  } catch (error) {
    if (error instanceof SyntaxError) return { error: "The JSON is invalid. Check the formatting and try again." };
    if (error instanceof z.ZodError) {
      return { error: error.issues.slice(0, 5).map(({ path, message }) => `${path.join(".") || key}: ${message}`).join("\n") };
    }
    console.error("Publishing website content failed.");
    return { error: "The site couldn’t save the changes. Please try again." };
  }
}
