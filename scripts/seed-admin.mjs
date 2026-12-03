// One-time administrator seed.
//
//   node --env-file=.env.local scripts/seed-admin.mjs
//
// Credentials are typed at a prompt (the password is hidden) or, for CI, read
// from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD. They are never written to disk
// or printed. The script refuses to run again once an administrator exists.
import { createInterface } from "node:readline";
import { MongoClient } from "mongodb";
import { hashPassword } from "better-auth/crypto";

const uri = process.env.MONGODB_URI;
if (!uri) fail("MONGODB_URI is not set. Run with --env-file=.env.local.");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function ask(question, hidden = false) {
  if (!hidden || !process.stdin.isTTY) {
    return new Promise((resolve) => {
      const rl = createInterface({ input: process.stdin, output: process.stdout });
      rl.question(question, (answer) => { rl.close(); resolve(answer); });
    });
  }
  // Hidden input: read raw keystrokes so nothing is echoed.
  return new Promise((resolve) => {
    let value = "";
    process.stdout.write(question);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\u0003") { process.stdout.write("\n"); process.exit(130); }
        if (ch === "\r" || ch === "\n") {
          process.stdin.setRawMode(false);
          process.stdin.pause();
          process.stdin.off("data", onData);
          process.stdout.write("\n");
          return resolve(value);
        }
        if (ch === "\u007f" || ch === "\b") value = value.slice(0, -1);
        else if (ch >= " ") value += ch;
      }
    };
    process.stdin.on("data", onData);
  });
}

const email = (process.env.SEED_ADMIN_EMAIL || await ask("Admin email: ")).trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD || await ask("Admin password (min 12 chars): ", true);
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("Enter a valid email address.");
if (password.length < 12 || password.length > 128) fail("The password must be 12–128 characters.");
if (!process.env.SEED_ADMIN_PASSWORD) {
  if (password !== await ask("Confirm password: ", true)) fail("The passwords did not match.");
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8_000 });
try {
  const db = client.db(process.env.MONGODB_DB || "nishant_creations");
  // Ensure a unique email index exists (the auth adapter may already have created one under another name).
  const indexes = await db.collection("studioUser").indexes().catch(() => []);
  if (!indexes.some((i) => i.unique && Object.keys(i.key).length === 1 && i.key.email === 1)) {
    await db.collection("studioUser").createIndex({ email: 1 }, { unique: true });
  }

  // Atomic lock: a second run (or a concurrent one) hits a duplicate key and stops.
  try {
    await db.collection("studioMeta").insertOne({ _id: "admin-seed", createdAt: new Date() });
  } catch (error) {
    if (error?.code === 11000) fail("An administrator has already been seeded. Nothing was changed.");
    throw error;
  }
  if (await db.collection("studioUser").estimatedDocumentCount() > 0) {
    fail("Administrator accounts already exist. Nothing was changed.");
  }

  const now = new Date();
  const { insertedId } = await db.collection("studioUser").insertOne({
    name: "Administrator", email, emailVerified: true, image: null, createdAt: now, updatedAt: now,
  });
  await db.collection("studioAccount").insertOne({
    userId: insertedId, accountId: insertedId.toString(), providerId: "credential",
    password: await hashPassword(password), createdAt: now, updatedAt: now,
  });
  console.log("Administrator created. Sign in at /studio-access/login. This cannot be run again.");
} finally {
  await client.close();
}
