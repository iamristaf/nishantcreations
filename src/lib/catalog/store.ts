import "server-only";
import { MongoServerError } from "mongodb";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { connection } from "next/server";
import { z } from "zod/v3";
import { getMongoDb, mongoConfigured } from "@/lib/mongodb";
import { catalogSchemas, offeringPath, slugify, type CatalogKind } from "./schemas";

export type CatalogItem<K extends CatalogKind> = z.output<(typeof catalogSchemas)[K]>;
type Doc = { _id: string; order: number; data: unknown; updatedAt: Date };

const collectionNames: Record<CatalogKind, string> = {
  books: "catalogBooks", offerings: "catalogOfferings", products: "catalogProducts", team: "catalogTeam", partners: "catalogPartners", events: "catalogEvents",
};

function collection(kind: CatalogKind) {
  return getMongoDb().collection<Doc>(collectionNames[kind]);
}

export function entityId(kind: CatalogKind, data: Record<string, unknown>) {
  if (kind === "offerings" || kind === "products" || kind === "events") return String(data.slug ?? "");
  if (kind === "partners") return slugify(String(data.name ?? ""));
  return String(data.id ?? "");
}

async function readAll<K extends CatalogKind>(kind: K) {
  const docs = await collection(kind).find().sort({ order: 1, _id: 1 }).toArray();
  const items: { id: string; order: number; value: CatalogItem<K> }[] = [];
  for (const doc of docs) {
    const parsed = catalogSchemas[kind].safeParse(doc.data);
    if (parsed.success) items.push({ id: doc._id, order: doc.order, value: parsed.data as CatalogItem<K> });
    else console.error(`Skipping invalid ${kind} record: ${doc._id}`);
  }
  return items;
}

/** Admin read: always fresh, includes ids and order. */
export function listCatalog<K extends CatalogKind>(kind: K) {
  return readAll(kind);
}

/** Public read: cached and kept out of static builds. */
export async function getCatalog<K extends CatalogKind>(kind: K): Promise<CatalogItem<K>[]> {
  if (!mongoConfigured()) return [];
  await connection();
  try {
    return await unstable_cache(
      async () => {
        const items = (await readAll(kind)).map((item) => item.value);
        // Never cache an empty result, so freshly seeded data shows up straight away.
        if (items.length === 0) throw new CatalogError("empty");
        return items;
      },
      ["catalog", kind],
      { tags: ["catalog"], revalidate: 300 },
    )();
  } catch {
    console.error(`Unable to read catalog: ${kind}`);
    return [];
  }
}

export async function getCatalogItem<K extends CatalogKind>(kind: K, id: string) {
  const doc = await collection(kind).findOne({ _id: id });
  if (!doc) return null;
  const parsed = catalogSchemas[kind].safeParse(doc.data);
  return parsed.success ? parsed.data as CatalogItem<K> : null;
}

function refresh() {
  revalidateTag("catalog");
  revalidatePath("/", "layout");
}

export class CatalogError extends Error {}

export async function saveCatalogItem(kind: CatalogKind, originalId: string | null, input: unknown) {
  const raw = { ...(input as Record<string, unknown>) };
  if (kind === "offerings" || kind === "products") raw.path = offeringPath(kind, String(raw.slug ?? ""));
  const parsed = catalogSchemas[kind].parse(raw);
  const id = entityId(kind, parsed as Record<string, unknown>);
  if (!id) throw new CatalogError("A valid identifier could not be created.");
  if (originalId && originalId !== id) throw new CatalogError("The identifier can’t be changed after creation.");

  const now = new Date();
  if (originalId) {
    const result = await collection(kind).updateOne({ _id: id }, { $set: { data: parsed, updatedAt: now } });
    if (!result.matchedCount) throw new CatalogError("This item no longer exists.");
  } else {
    const last = await collection(kind).find().sort({ order: -1 }).limit(1).next();
    try {
      await collection(kind).insertOne({ _id: id, order: (last?.order ?? 0) + 1, data: parsed, updatedAt: now });
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) throw new CatalogError(`An item with the identifier “${id}” already exists.`);
      throw error;
    }
  }
  refresh();
  return id;
}

export async function deleteCatalogItem(kind: CatalogKind, id: string) {
  await collection(kind).deleteOne({ _id: id });
  refresh();
}

export async function moveCatalogItem(kind: CatalogKind, id: string, direction: "up" | "down") {
  const docs = await collection(kind).find({}, { projection: { _id: 1 } }).sort({ order: 1, _id: 1 }).toArray();
  const index = docs.findIndex((doc) => doc._id === id);
  const swap = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swap < 0 || swap >= docs.length) return;
  const ids = docs.map((doc) => doc._id);
  [ids[index], ids[swap]] = [ids[swap], ids[index]];
  await collection(kind).bulkWrite(ids.map((_id, order) => ({ updateOne: { filter: { _id }, update: { $set: { order: order + 1 } } } })));
  refresh();
}
