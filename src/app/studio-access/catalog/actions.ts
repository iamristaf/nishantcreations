"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod/v3";
import { requireStudioSession } from "@/lib/auth/session";
import { isCatalogKind } from "@/lib/catalog/schemas";
import { CatalogError, deleteCatalogItem, moveCatalogItem, saveCatalogItem } from "@/lib/catalog/store";
import { saveContent } from "@/lib/content/server";

type Errors = Record<string, string>;
export type SaveResult = { ok: true; id?: string; revision?: number } | { ok: false; error?: string; errors?: Errors };

function describe(error: unknown): SaveResult {
  if (error instanceof z.ZodError) {
    const errors: Errors = {};
    for (const issue of error.issues) {
      const key = issue.path.join(".");
      if (errors[key]) continue;
      errors[key] = issue.code === "invalid_union"
        ? "Enter a web address starting with https:// or a site path starting with /"
        : issue.message === "Required" ? "This field is required." : issue.message;
    }
    return { ok: false, error: "Please fix the highlighted fields.", errors };
  }
  if (error instanceof CatalogError) return { ok: false, error: error.message };
  console.error("Admin save failed.");
  return { ok: false, error: "The changes couldn’t be saved. Please try again." };
}

export async function saveCatalogAction(kind: string, originalId: string | null, value: unknown): Promise<SaveResult> {
  await requireStudioSession();
  if (!isCatalogKind(kind) || (originalId !== null && typeof originalId !== "string") || typeof value !== "object" || value === null) {
    return { ok: false, error: "Invalid request." };
  }
  try {
    return { ok: true, id: await saveCatalogItem(kind, originalId, value) };
  } catch (error) {
    return describe(error);
  }
}

export async function deleteCatalogAction(kind: string, id: string): Promise<SaveResult> {
  await requireStudioSession();
  if (!isCatalogKind(kind) || typeof id !== "string") return { ok: false, error: "Invalid request." };
  try {
    await deleteCatalogItem(kind, id);
    return { ok: true };
  } catch (error) {
    return describe(error);
  }
}

export async function moveCatalogAction(formData: FormData) {
  await requireStudioSession();
  const kind = String(formData.get("kind") ?? "");
  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!isCatalogKind(kind) || !id) return;
  await moveCatalogItem(kind, id, direction);
  revalidatePath(`/studio-access/catalog/${kind}`);
}

const settingKeys = ["site", "home", "pages"] as const;

export async function saveSettingAction(key: string, revision: number, value: unknown): Promise<SaveResult> {
  const session = await requireStudioSession();
  if (!(settingKeys as readonly string[]).includes(key) || !Number.isSafeInteger(revision) || revision < 0) return { ok: false, error: "Invalid request." };
  try {
    const saved = await saveContent(key as (typeof settingKeys)[number], revision, value, session.user.id, false);
    if (!saved) return { ok: false, error: "These settings were changed in another session. Reload the page before saving." };
    return { ok: true, revision: saved.revision };
  } catch (error) {
    return describe(error);
  }
}
