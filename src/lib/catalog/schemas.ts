import { z } from "zod/v3";
import { offeringGroups } from "@/data/ecosystem";

export const short = z.string().trim().min(1).max(220);
export const prose = z.string().trim().min(1).max(6000);
export const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only.").max(100);
export const localPath = z.string().max(300).regex(/^\/(?!\/)[A-Za-z0-9_./-]+$/, "Use a site path like /books/cover.jpg").refine(
  (path) => !path.split("/").some((part) => part === "." || part === ".."),
  "Use a site-relative path.",
);
export const https = z.string().max(2000).url("Enter a valid URL").refine((url) => url.startsWith("https://"), "Use an HTTPS URL.");
export const href = z.union([
  https,
  z.string().max(500).regex(/^\/(?!\/)[A-Za-z0-9_./#?&=%-]*$/, "Use an https:// URL or a site path like /contact"),
]);
export const link = z.object({ label: short, href }).strict();
export const section = z.object({ title: short, body: prose }).strict();

export const bookSchema = z.object({
  id: idSchema, title: short, author: short, coverImage: z.union([https, localPath]), genre: short, language: short,
  publishedYear: z.number().int().min(1000).max(3000), shortDescription: prose,
  buyLinks: z.array(z.object({ platform: short, url: z.union([https, z.literal("#")]), isAppDownload: z.boolean().optional() }).strict()).max(20),
}).strict();

export const offeringSchema = z.object({
  slug: idSchema, path: localPath, group: z.enum(offeringGroups), title: short, description: prose,
  actions: z.tuple([link]).rest(link), sections: z.array(section).max(30),
}).strict();

export const teamSchema = z.object({
  id: idSchema, name: short, role: short, bio: prose.optional(), profileImage: z.union([https, localPath]).optional(),
  socials: z.object({ instagram: https.optional(), twitter: https.optional(), linkedin: https.optional(), website: https.optional() }).strict().optional(),
}).strict();

export const partnerSchema = z.object({ name: short, logo: localPath, url: https }).strict();

const isoDate = z.string().datetime({ offset: true, message: "Choose a valid date and time." });
export const eventSchema = z.object({
  slug: idSchema, type: z.enum(["online", "live"]), title: short, subtitle: short.optional(),
  description: prose, longDescription: prose.optional(), date: isoDate, status: z.enum(["upcoming", "live", "ended"]),
  venue: short.optional(), city: short.optional(),
  platformLabel: short.optional(), platformUrl: https.optional(),
  price: z.number().nonnegative().optional(), requiresRegistration: z.boolean().default(false),
  tiers: z.array(z.object({
    id: z.enum(["vip", "normal"]), label: short, price: z.number().min(1, "Enter a price of at least 1."), description: short,
    availableFrom: isoDate, totalSeats: z.number().int().positive().optional(),
  }).strict()).max(2).default([]),
}).strict().superRefine((event, context) => {
  if (new Set(event.tiers.map((t) => t.id)).size !== event.tiers.length) context.addIssue({ code: "custom", path: ["tiers"], message: "Each ticket type can only be used once." });
  if (event.type === "live" && (!event.venue || !event.city)) context.addIssue({ code: "custom", path: ["venue"], message: "Live events need a venue and city." });
  if (event.type === "live" && event.tiers.length === 0) context.addIssue({ code: "custom", path: ["tiers"], message: "Add at least one ticket type." });
});

export const catalogKinds = ["books", "offerings", "products", "team", "partners", "events"] as const;
export type CatalogKind = (typeof catalogKinds)[number];
export const catalogSchemas = {
  books: bookSchema, offerings: offeringSchema, products: offeringSchema, team: teamSchema, partners: partnerSchema, events: eventSchema,
} as const;
export function isCatalogKind(value: string): value is CatalogKind {
  return (catalogKinds as readonly string[]).includes(value);
}

export function slugify(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);
}

/** Public URL path is always derived from the slug so it can't drift. */
export function offeringPath(kind: "offerings" | "products", slug: string) {
  if (kind === "products") return `/products/${slug}`;
  return slug === "cozy-colony" ? "/cozy-colony" : `/explore/${slug}`;
}
