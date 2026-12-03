// Imports the studio's starting content into MongoDB.
//
//   node --env-file=.env.local scripts/seed-content.mjs
//
// Safe to run more than once: collections that already contain records, and
// content documents that already exist, are left untouched.
import { readFileSync } from "node:fs";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) { console.error("MONGODB_URI is not set. Run with --env-file=.env.local."); process.exit(1); }

const seed = JSON.parse(readFileSync(new URL("./seed/content.json", import.meta.url), "utf8"));
const slugify = (text) => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);
const catalog = {
  books: { collection: "catalogBooks", id: (x) => x.id },
  offerings: { collection: "catalogOfferings", id: (x) => x.slug },
  products: { collection: "catalogProducts", id: (x) => x.slug },
  team: { collection: "catalogTeam", id: (x) => x.id },
  partners: { collection: "catalogPartners", id: (x) => slugify(x.name) },
  events: { collection: "catalogEvents", id: (x) => x.slug },
};

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8_000 });
try {
  const db = client.db(process.env.MONGODB_DB || "nishant_creations");
  const now = new Date();

  for (const [kind, { collection, id }] of Object.entries(catalog)) {
    const target = db.collection(collection);
    if (await target.estimatedDocumentCount() > 0) { console.log(`• ${kind}: already has records, skipped`); continue; }
    // Prefer content previously edited in the old JSON editor, otherwise use the seed file.
    const legacy = await db.collection("websiteContent").findOne({ _id: kind });
    const items = Array.isArray(legacy?.value) ? legacy.value : seed[kind];
    await target.insertMany(items.map((data, index) => ({ _id: id(data), order: index + 1, data, updatedAt: now })));
    console.log(`✓ ${kind}: imported ${items.length}${Array.isArray(legacy?.value) ? " (from earlier edits)" : ""}`);
  }

  for (const [key, value] of Object.entries(seed.singletons)) {
    const result = await db.collection("websiteContent").updateOne(
      { _id: key }, { $setOnInsert: { value, revision: 1, updatedAt: now, updatedBy: "seed" } }, { upsert: true },
    );
    console.log(result.upsertedCount ? `✓ ${key}: created` : `• ${key}: already exists, skipped`);
  }
} finally {
  await client.close();
}
