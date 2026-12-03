import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/catalog/store";
import { getContent } from "@/lib/content/server";
import { SITE_URL } from "@/data/ecosystem";

const indexablePaths = [
  "/",
  "/explore",
  "/catalogue",
  "/products",
  "/team",
  "/submissions",
  "/contact",
  "/terms",
  "/concerts",
  "/browser-memory/pro",
  "/privacy",
  "/cozy-colony/privacy",
  "/iamristaf/privacy",
  "/nccalculator/privacy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [offerings, books, additionalProducts, events] = await Promise.all([getContent("offerings"), getContent("books"), getContent("products"), getCatalog("events")]);
  return [...indexablePaths, ...offerings.map((offering) => offering.path),
    ...additionalProducts.map((product) => product.path), ...books.map((book) => `/catalogue/${book.id}`), ...events.map((event) => `/concerts/${event.slug}`)].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
