import { z } from "zod/v3";
import {
  bookSchema, href, https, idSchema as id, link, localPath, offeringSchema, partnerSchema, prose, section, short, teamSchema,
} from "@/lib/catalog/schemas";

const text = (max: number) => z.string().trim().max(max).default("");
const heading = z.object({ title: short, description: prose }).strict();

function content<T, I = T>(label: string, description: string, schema: z.ZodType<T, z.ZodTypeDef, I>, initial: I) {
  return { label, description, schema, initial };
}

// Website copy lives in MongoDB (seed it with `npm run seed:content`). These are only
// empty placeholders used when a document hasn't been created yet.
const defaultSite = { name: "Nishant Creations", logo: "/logo.png", tagline: "", navigation: [], footer: [] };
const defaultHome = {
  kicker: "", title: "Nishant Creations", description: "", actions: [],
  catalogueLabel: "From our catalogue", catalogueLink: { href: "/catalogue", label: "Browse the catalogue" },
  offeringsTitle: "What we do", sections: [],
};
const emptyHeading = { title: "", description: "" };
const defaultPages = {
  explore: emptyHeading, team: emptyHeading, concerts: emptyHeading,
  contact: { ...emptyHeading, email: "", emailTitle: "", emailIntro: "", replyText: "", submissionsTitle: "", submissionsText: "" },
  submissions: { ...emptyHeading, reviewTitle: "", reviewText: "" },
  browserMemory: { ...emptyHeading, intro: "", features: [], activation: "" },
};

const legalDocument = heading.extend({ sections: z.array(section.extend({ anchor: id.optional() }).strict()).min(1).max(100) }).strict();

export const contentDefinitions = {
  site: content("Site and navigation", "Site name, logo, header links, and footer columns.", z.object({
    name: short, logo: localPath, tagline: short,
    navigation: z.array(link).max(12),
    footer: z.array(z.object({ title: short, links: z.array(link).max(16) }).strict()).max(5),
  }).strict(), defaultSite),
  home: content("Homepage", "Edit the headline, calls to action, catalogue link, and homepage sections.", z.object({
    kicker: short, title: short, description: prose, actions: z.array(link).max(5),
    catalogueLabel: short, catalogueLink: link, offeringsTitle: short,
    sections: z.array(section.extend({ links: z.array(link).max(6) }).strict()).max(12),
    blocks: z.object({
      stats: z.object({ enabled: z.boolean().default(false) }).strict().default({}),
      featuredBooks: z.object({ enabled: z.boolean().default(false), eyebrow: text(80), title: text(220), count: z.number().int().min(1).max(12).default(6) }).strict().default({}),
      events: z.object({ enabled: z.boolean().default(false), eyebrow: text(80), title: text(220) }).strict().default({}),
      steps: z.object({ enabled: z.boolean().default(false), eyebrow: text(80), title: text(220), items: z.array(z.object({ title: short, text: short }).strict()).max(6).default([]) }).strict().default({}),
      team: z.object({ enabled: z.boolean().default(false), eyebrow: text(80), title: text(220) }).strict().default({}),
      cta: z.object({ enabled: z.boolean().default(false), title: text(220), text: text(600), primaryLabel: text(80), primaryHref: z.union([href, z.literal("")]).default(""), secondaryLabel: text(80), secondaryHref: z.union([href, z.literal("")]).default("") }).strict().default({}),
    }).strict().optional(),
  }).strict(), defaultHome),
  pages: content("Page copy", "Edit the main copy for Explore, About, Contact, Submissions, Events, and Browser Memory Pro.", z.object({
    explore: heading.strict(),
    team: heading.strict(),
    contact: heading.extend({
      email: z.string().email().max(254), emailTitle: short, emailIntro: prose, replyText: prose,
      submissionsTitle: short, submissionsText: prose,
    }).strict(),
    submissions: heading.extend({ reviewTitle: short, reviewText: prose }).strict(),
    concerts: heading.strict(),
    browserMemory: heading.extend({ intro: short, features: z.array(prose).max(40), activation: prose }).strict(),
  }).strict(), defaultPages),
  // Managed as database collections from the admin Catalogue pages, not as JSON documents.
  offerings: content("Projects and offerings", "Managed in Admin > Products & projects.", z.array(offeringSchema), []),
  products: content("Additional product pages", "Managed in Admin > Products & projects.", z.array(offeringSchema), []),
  books: content("Book catalogue", "Managed in Admin > Books.", z.array(bookSchema), []),
  team: content("Team members", "Managed in Admin > Team.", z.array(teamSchema), []),
  partners: content("Distribution partners", "Managed in Admin > Partners.", z.array(partnerSchema), []),
  legal: content("Legal pages", "Each key may contain an updated document. Omit a key to keep its current published policy.", z.object({
    privacy: legalDocument.optional(),
    cozyColony: legalDocument.optional(),
    iamristaf: legalDocument.optional(),
    ncCalculator: legalDocument.optional(),
    terms: legalDocument.optional(),
  }).strict(), {}),
};

export type ContentKey = keyof typeof contentDefinitions;
export type ContentValue<K extends ContentKey> = z.output<(typeof contentDefinitions)[K]["schema"]>;

export function isContentKey(key: string): key is ContentKey {
  return Object.hasOwn(contentDefinitions, key);
}

export const catalogContentKeys = ["offerings", "products", "books", "team", "partners"] as const;
