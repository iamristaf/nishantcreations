import "server-only";
import { createHash } from "node:crypto";
import { MongoServerError } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";
import type { SubmissionFormData } from "@/lib/submissionSchema";
import type { ManuscriptStatus, RequestKind, SupportStatus, supportCategories } from "./model";

type AccountIdentity = { id: string; email: string; name: string };
type Reply = { body: string; sender: "studio" | "user"; createdAt: Date };

type RequestBase = {
  _id: string;
  userId: string;
  authorName: string;
  authorEmail: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  replies: Reply[];
  revision: number;
};

export type WebsiteRequest = RequestBase & (
  | { kind: "support"; status: SupportStatus; category: (typeof supportCategories)[number]; message: string }
  | { kind: "manuscripts"; status: ManuscriptStatus; submission: SubmissionFormData }
);

function inbox() {
  return getMongoDb().collection<WebsiteRequest>("websiteRequests");
}

let indexes: Promise<unknown> | undefined;
function ensureIndexes() {
  return indexes ??= Promise.all([
    inbox().createIndex({ kind: 1, updatedAt: -1, _id: -1 }),
    inbox().createIndex({ userId: 1, kind: 1, updatedAt: -1, _id: -1 }),
  ]).catch((error) => { indexes = undefined; throw error; });
}

export async function findRequest(kind: RequestKind, id: string, owner?: string) {
  if (!/^[a-f0-9]{24}$/.test(id)) return null;
  return inbox().findOne({ _id: id, kind, ...(owner ? { userId: owner } : {}) });
}

export async function listRequests(kind: RequestKind, cursor?: string, owner?: string) {
  await ensureIndexes();
  const pageSize = 20;
  const match = { kind, ...(owner ? { userId: owner } : {}) };
  const previous = cursor && /^[a-f0-9]{24}$/.test(cursor)
    ? await inbox().findOne({ ...match, _id: cursor }, { projection: { updatedAt: 1 } })
    : null;
  const filter = previous ? {
    ...match, $or: [
      { updatedAt: { $lt: previous.updatedAt } },
      { updatedAt: previous.updatedAt, _id: { $lt: previous._id } },
    ],
  } : match;
  const items = await inbox().find(filter)
    .project<Pick<WebsiteRequest, "_id" | "title" | "authorName" | "status" | "updatedAt">>({
      title: 1, authorName: 1, status: 1, updatedAt: 1,
    })
    .sort({ updatedAt: -1, _id: -1 }).limit(pageSize + 1).toArray();
  return { items: items.slice(0, pageSize), next: items.length > pageSize ? items[pageSize - 1]._id : null };
}

export async function createRequest(
  account: AccountIdentity,
  operation: string,
  data: Pick<Extract<WebsiteRequest, { kind: "support" }>, "kind" | "title" | "category" | "message" | "status"> |
    Pick<Extract<WebsiteRequest, { kind: "manuscripts" }>, "kind" | "title" | "submission" | "status">,
) {
  await ensureIndexes();
  const _id = createHash("sha256").update(`${account.id}:${data.kind}:${operation}`).digest("hex").slice(0, 24);
  const now = new Date();
  try {
    await inbox().insertOne({
      _id, userId: account.id, authorName: account.name, authorEmail: account.email,
      createdAt: now, updatedAt: now, replies: [], revision: 0, ...data,
    });
  } catch (error) {
    if (!(error instanceof MongoServerError && error.code === 11000) ||
        !await findRequest(data.kind, _id, account.id)) throw error;
  }
  return _id;
}

export async function updateRequest(
  request: WebsiteRequest,
  revision: number,
  status: WebsiteRequest["status"],
  reply?: Reply,
) {
  const now = new Date();
  const result = await inbox().updateOne(
    { _id: request._id, kind: request.kind, userId: request.userId, revision,
      ...(reply ? { "replies.199": { $exists: false } } : {}) },
    {
      $set: { status, updatedAt: now },
      $inc: { revision: 1 },
      ...(reply ? { $push: { replies: reply } } : {}),
    },
  );
  return result.modifiedCount === 1;
}

export async function requestCounts() {
  const rows = await inbox().aggregate<{ _id: { kind: RequestKind; status: string }; n: number }>([
    { $group: { _id: { kind: "$kind", status: "$status" }, n: { $sum: 1 } } },
  ]).toArray();
  const count = (kind: RequestKind, statuses?: string[]) =>
    rows.filter((r) => r._id.kind === kind && (!statuses || statuses.includes(r._id.status))).reduce((sum, r) => sum + r.n, 0);
  return {
    support: count("support"), supportOpen: count("support", ["open", "in-review"]),
    manuscripts: count("manuscripts"), manuscriptsPending: count("manuscripts", ["submitted", "in-review"]),
  };
}
