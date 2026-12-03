import "server-only";
import { ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";

export type NotificationKind = "ticket" | "manuscript" | "reply" | "status";
type Doc = { _id: ObjectId; audience: string; kind: NotificationKind; title: string; body?: string; href: string; createdAt: Date; readAt: Date | null };

/** "admin" reaches every administrator; "user:<id>" reaches one website account. */
export type Audience = "admin" | `user:${string}`;

function notifications() {
  return getMongoDb().collection<Doc>("notifications");
}

let indexes: Promise<unknown> | undefined;
function ensureIndexes() {
  return indexes ??= Promise.all([
    notifications().createIndex({ audience: 1, createdAt: -1 }),
    notifications().createIndex({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 3600 }),
  ]).catch((error) => { indexes = undefined; throw error; });
}

/** Never lets a notification failure break the action that triggered it. */
export async function notify(audience: Audience, entry: { kind: NotificationKind; title: string; body?: string; href: string }) {
  try {
    await ensureIndexes();
    await notifications().insertOne({
      _id: new ObjectId(), audience, kind: entry.kind, title: entry.title.slice(0, 140),
      body: entry.body?.slice(0, 200), href: entry.href, createdAt: new Date(), readAt: null,
    });
  } catch {
    console.error("A notification could not be saved.");
  }
}

export async function listNotifications(audience: Audience, limit = 20) {
  await ensureIndexes();
  const [items, unread] = await Promise.all([
    notifications().find({ audience }).sort({ createdAt: -1 }).limit(limit).toArray(),
    notifications().countDocuments({ audience, readAt: null }),
  ]);
  return {
    unread,
    items: items.map((n) => ({
      id: n._id.toHexString(), kind: n.kind, title: n.title, body: n.body ?? "", href: n.href,
      createdAt: n.createdAt.toISOString(), read: n.readAt !== null,
    })),
  };
}

export async function markNotificationsRead(audience: Audience, ids: string[] | "all") {
  const filter = ids === "all"
    ? { audience, readAt: null }
    : { audience, readAt: null, _id: { $in: ids.filter((id) => ObjectId.isValid(id)).map((id) => new ObjectId(id)) } };
  await notifications().updateMany(filter, { $set: { readAt: new Date() } });
}
