import "server-only";
import { getMongoDb } from "@/lib/mongodb";

export async function userSummary() {
  const users = getMongoDb().collection("user");
  const [total, recent] = await Promise.all([
    users.estimatedDocumentCount(),
    users.find({}, { projection: { name: 1, email: 1, emailVerified: 1, createdAt: 1 } })
      .sort({ createdAt: -1 }).limit(100).toArray(),
  ]);
  return {
    total,
    recent: recent.map((u) => ({
      id: String(u._id), name: String(u.name ?? ""), email: String(u.email ?? ""),
      verified: u.emailVerified === true, createdAt: u.createdAt instanceof Date ? u.createdAt : null,
    })),
  };
}
