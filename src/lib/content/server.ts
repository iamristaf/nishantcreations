import "server-only";
import { MongoServerError } from "mongodb";
import { cache } from "react";
import { unstable_cache, revalidatePath, revalidateTag } from "next/cache";
import { connection } from "next/server";
import { getMongoDb, mongoConfigured } from "@/lib/mongodb";
import { getCatalog } from "@/lib/catalog/store";
import { isCatalogKind } from "@/lib/catalog/schemas";
import { contentDefinitions, type ContentKey, type ContentValue } from "./definitions";

type ContentRecord = {
  _id: ContentKey;
  value?: unknown;
  revision: number;
  updatedAt: Date;
  updatedBy: string;
};

function contentCollection() {
  return getMongoDb().collection<ContentRecord>("websiteContent");
}

export async function readContentDocument<K extends ContentKey>(key: K) {
  const definition = contentDefinitions[key];
  const saved = await contentCollection().findOne({ _id: key });
  const initial = definition.initial as ContentValue<K>;
  if (saved?.value === undefined) return { value: initial, revision: saved?.revision ?? 0, updatedAt: saved?.updatedAt };
  return {
    value: definition.schema.parse(saved.value) as ContentValue<K>,
    revision: saved.revision,
    updatedAt: saved.updatedAt,
  };
}

export const getContent = cache(async <K extends ContentKey>(key: K): Promise<ContentValue<K>> => {
  if (isCatalogKind(key)) return await getCatalog(key) as ContentValue<K>;
  const initial = contentDefinitions[key].initial as ContentValue<K>;
  if (!mongoConfigured()) return initial;

  // Keep database calls out of static builds, including builds that have production credentials.
  await connection();
  try {
    return await unstable_cache(
      async () => {
        const doc = await readContentDocument(key);
        // Never cache the placeholder used before a document exists.
        if (doc.revision === 0) throw new Error("not saved yet");
        return doc.value;
      },
      ["website-content", key],
      { tags: ["website-content"], revalidate: 300 },
    )();
  } catch {
    console.error(`Unable to read website content: ${key}`);
    return initial;
  }
});

export async function saveContent(key: ContentKey, revision: number, value: unknown, userId: string, reset: boolean) {
  const now = new Date();
  const parsed = reset ? undefined : contentDefinitions[key].schema.parse(value);
  try {
    const result = await contentCollection().updateOne(
      { _id: key, revision },
      {
        $set: { updatedAt: now, updatedBy: userId, ...(reset ? {} : { value: parsed }) },
        $inc: { revision: 1 },
        ...(reset ? { $unset: { value: "" } } : {}),
      },
      { upsert: revision === 0 },
    );
    if (!result.matchedCount && !result.upsertedCount) return null;
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) return null;
    throw error;
  }
  revalidateTag("website-content");
  revalidatePath("/", "layout");
  return { revision: revision + 1, value: parsed ?? contentDefinitions[key].initial, updatedAt: now.toISOString() };
}
