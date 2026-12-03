import "server-only";
import { MongoClient } from "mongodb";

const mongoState = globalThis as typeof globalThis & { ncMongoClient?: MongoClient };

export function mongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export function getMongoClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required");

  return mongoState.ncMongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5_000,
  });
}

export function getMongoDb() {
  return getMongoClient().db(process.env.MONGODB_DB || "nishant_creations");
}
