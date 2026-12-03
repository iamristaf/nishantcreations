// Field specifications that drive the admin forms. Plain data so it can be used on the client.
import { offeringGroups } from "@/data/ecosystem";

export type Field =
  | { type: "text" | "url" | "textarea" | "number" | "image" | "datetime"; name: string; label: string; help?: string; placeholder?: string; required?: boolean; rows?: number; lockOnEdit?: boolean; slugFrom?: string }
  | { type: "select"; name: string; label: string; help?: string; options: readonly string[] }
  | { type: "checkbox"; name: string; label: string; help?: string }
  | { type: "group"; name: string; label: string; help?: string; fields: Field[] }
  | { type: "list"; name: string; label: string; itemLabel: string; help?: string; fields: Field[]; min?: number; max?: number }
  | { type: "strings"; name: string; label: string; itemLabel: string; help?: string };

const link: Field[] = [
  { type: "text", name: "label", label: "Label", required: true },
  { type: "text", name: "href", label: "Link", placeholder: "/contact or https://…", required: true },
];

export const catalogMeta = {
  books: { title: "Books", singular: "book", nav: "books", blurb: "The book catalogue shown on the website. The first six appear on the home page.", publicPath: (id: string) => `/catalogue/${id}` },
  offerings: { title: "Projects & apps", singular: "project", nav: "offerings", blurb: "Studio projects shown under “What we do” and on the Explore page.", publicPath: (id: string) => id === "cozy-colony" ? "/cozy-colony" : `/explore/${id}` },
  products: { title: "Product pages", singular: "product page", nav: "products", blurb: "Standalone app and product pages.", publicPath: (id: string) => `/products/${id}` },
  team: { title: "Team", singular: "team member", nav: "team", blurb: "People shown on the About page and the home page.", publicPath: () => "/team" },
  events: { title: "Events", singular: "event", nav: "events", blurb: "Online streams and live in-person events with tickets.", publicPath: (id: string) => `/concerts/${id}` },
  partners: { title: "Partners", singular: "partner", nav: "partners", blurb: "Distribution partners listed on the publishing page.", publicPath: () => "/explore/publishing" },
} as const;

export const catalogSpecs: Record<keyof typeof catalogMeta, Field[]> = {
  books: [
    { type: "text", name: "title", label: "Title", required: true },
    { type: "text", name: "id", label: "URL name", help: "Used in the page address (/catalogue/this-name). Lowercase letters, numbers and hyphens. Can’t be changed later.", required: true, lockOnEdit: true, slugFrom: "title" },
    { type: "text", name: "author", label: "Author", required: true },
    { type: "text", name: "genre", label: "Genre", placeholder: "e.g. Dark Romance", required: true },
    { type: "text", name: "language", label: "Language", required: true },
    { type: "number", name: "publishedYear", label: "Published year", required: true },
    { type: "image", name: "coverImage", label: "Cover image", help: "Upload an image or paste its address.", required: true },
    { type: "textarea", name: "shortDescription", label: "Description", rows: 5, required: true },
    { type: "list", name: "buyLinks", label: "Where to read or buy", itemLabel: "link", max: 20, fields: [
      { type: "text", name: "platform", label: "Platform", placeholder: "e.g. Amazon", required: true },
      { type: "url", name: "url", label: "Address", placeholder: "https://… (use # for coming soon)", required: true },
      { type: "checkbox", name: "isAppDownload", label: "This is the Nishant Creations app download" },
    ] },
  ],
  offerings: offeringFields("Appears at /explore/<url name>."),
  products: offeringFields("Appears at /products/<url name>."),
  team: [
    { type: "text", name: "name", label: "Full name", required: true },
    { type: "text", name: "id", label: "URL name", help: "Unique identifier. Can’t be changed later.", required: true, lockOnEdit: true, slugFrom: "name" },
    { type: "text", name: "role", label: "Role", required: true },
    { type: "textarea", name: "bio", label: "Short bio", rows: 4 },
    { type: "image", name: "profileImage", label: "Photo" },
    { type: "group", name: "socials", label: "Social links", fields: [
      { type: "url", name: "instagram", label: "Instagram", placeholder: "https://instagram.com/…" },
      { type: "url", name: "twitter", label: "X / Twitter", placeholder: "https://x.com/…" },
      { type: "url", name: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/…" },
      { type: "url", name: "website", label: "Website", placeholder: "https://…" },
    ] },
  ],
  events: [
    { type: "text", name: "title", label: "Event title", required: true },
    { type: "text", name: "slug", label: "URL name", help: "The page address is /concerts/this-name. Can’t be changed later.", required: true, lockOnEdit: true, slugFrom: "title" },
    { type: "select", name: "type", label: "Event type", options: ["online", "live"], help: "Online = streamed with free registration. Live = in-person with paid tickets." },
    { type: "select", name: "status", label: "Status", options: ["upcoming", "live", "ended"] },
    { type: "datetime", name: "date", label: "Date and time (India time)", required: true },
    { type: "text", name: "subtitle", label: "Subtitle" },
    { type: "textarea", name: "description", label: "Short description", rows: 2, required: true },
    { type: "textarea", name: "longDescription", label: "Full description", rows: 5 },
    { type: "group", name: "", label: "Online events", fields: [
      { type: "text", name: "platformLabel", label: "Platform", placeholder: "e.g. YouTube Live" },
      { type: "url", name: "platformUrl", label: "Stream link", placeholder: "https://…", help: "Add this once the stream is ready." },
      { type: "number", name: "price", label: "Entry price (₹)", help: "Leave empty for free entry." },
      { type: "checkbox", name: "requiresRegistration", label: "Require email registration" },
    ] },
    { type: "group", name: "", label: "Live events", fields: [
      { type: "text", name: "venue", label: "Venue" },
      { type: "text", name: "city", label: "City" },
      { type: "list", name: "tiers", label: "Ticket types", itemLabel: "ticket type", max: 2, fields: [
        { type: "text", name: "label", label: "Name", placeholder: "e.g. VIP", required: true },
        { type: "select", name: "id", label: "Ticket category", options: ["vip", "normal"], help: "VIP or normal (general admission). Each can be used once per event." },
        { type: "number", name: "price", label: "Price (₹)", required: true },
        { type: "textarea", name: "description", label: "What’s included", rows: 2, required: true },
        { type: "datetime", name: "availableFrom", label: "Sales open from", required: true },
        { type: "number", name: "totalSeats", label: "Seat limit", help: "Optional." },
      ] },
    ] },
  ],
  partners: [
    { type: "text", name: "name", label: "Partner name", required: true, lockOnEdit: true, help: "Can’t be changed after creation." },
    { type: "image", name: "logo", label: "Logo", help: "A site path such as /partners/amazon.png.", required: true },
    { type: "url", name: "url", label: "Website", placeholder: "https://…", required: true },
  ],
};

function offeringFields(help: string): Field[] {
  return [
    { type: "text", name: "title", label: "Title", required: true },
    { type: "text", name: "slug", label: "URL name", help: `${help} Can’t be changed later.`, required: true, lockOnEdit: true, slugFrom: "title" },
    { type: "select", name: "group", label: "Group", options: offeringGroups },
    { type: "textarea", name: "description", label: "Summary", rows: 3, required: true },
    { type: "list", name: "actions", label: "Buttons", itemLabel: "button", min: 1, max: 6, help: "The first button is the main one.", fields: link },
    { type: "list", name: "sections", label: "Content sections", itemLabel: "section", max: 30, fields: [
      { type: "text", name: "title", label: "Heading", required: true },
      { type: "textarea", name: "body", label: "Text", rows: 4, required: true },
    ] },
  ];
}

export const catalogDefaults: Record<keyof typeof catalogMeta, Record<string, unknown>> = {
  books: { language: "English", publishedYear: new Date().getFullYear(), buyLinks: [] },
  offerings: { group: offeringGroups[0], actions: [{ label: "", href: "" }], sections: [] },
  products: { group: "Apps & games", actions: [{ label: "", href: "" }], sections: [] },
  team: {},
  partners: {},
  events: { type: "online", status: "upcoming", requiresRegistration: false, tiers: [] },
};

export const settingsSpecs: Record<"site" | "home" | "pages", Field[]> = {
  site: [
    { type: "group", name: "", label: "Identity", fields: [
      { type: "text", name: "name", label: "Site name", required: true },
      { type: "text", name: "tagline", label: "Tagline", help: "Shown in the footer.", required: true },
      { type: "image", name: "logo", label: "Logo", help: "A site path such as /logo.png.", required: true },
    ] },
    { type: "list", name: "navigation", label: "Header menu", itemLabel: "menu link", max: 12, fields: link },
    { type: "list", name: "footer", label: "Footer columns", itemLabel: "column", max: 5, fields: [
      { type: "text", name: "title", label: "Column title", required: true },
      { type: "list", name: "links", label: "Links", itemLabel: "link", max: 16, fields: link },
    ] },
  ],
  home: [
    { type: "group", name: "", label: "Hero", fields: [
      { type: "text", name: "kicker", label: "Small label above the title", required: true },
      { type: "text", name: "title", label: "Headline", required: true },
      { type: "textarea", name: "description", label: "Intro text", rows: 3, required: true },
      { type: "list", name: "actions", label: "Hero buttons", itemLabel: "button", max: 5, help: "The first button is highlighted.", fields: link },
      { type: "text", name: "catalogueLabel", label: "Book shelf caption", required: true },
      { type: "group", name: "catalogueLink", label: "Bookstore link", fields: link },
    ] },
    { type: "group", name: "", label: "“What we do” section", fields: [
      { type: "text", name: "offeringsTitle", label: "Section title", required: true },
    ] },
    { type: "list", name: "sections", label: "Highlight cards (bottom of the page)", itemLabel: "card", max: 12, fields: [
      { type: "text", name: "title", label: "Title", required: true },
      { type: "textarea", name: "body", label: "Text", rows: 3, required: true },
      { type: "list", name: "links", label: "Links", itemLabel: "link", max: 6, fields: link },
    ] },
    { type: "group", name: "blocks", label: "Page sections", help: "Turn sections on or off and change their wording.", fields: [
      { type: "group", name: "stats", label: "Numbers strip", fields: [{ type: "checkbox", name: "enabled", label: "Show this section" }] },
      { type: "group", name: "featuredBooks", label: "Featured books", fields: [
        { type: "checkbox", name: "enabled", label: "Show this section" },
        { type: "text", name: "eyebrow", label: "Small label" }, { type: "text", name: "title", label: "Title" },
        { type: "number", name: "count", label: "How many books", help: "1 to 12" },
      ] },
      { type: "group", name: "events", label: "Upcoming events", fields: [
        { type: "checkbox", name: "enabled", label: "Show this section" },
        { type: "text", name: "eyebrow", label: "Small label" }, { type: "text", name: "title", label: "Title" },
      ] },
      { type: "group", name: "steps", label: "How it works (authors)", fields: [
        { type: "checkbox", name: "enabled", label: "Show this section" },
        { type: "text", name: "eyebrow", label: "Small label" }, { type: "text", name: "title", label: "Title" },
        { type: "list", name: "items", label: "Steps", itemLabel: "step", max: 6, fields: [
          { type: "text", name: "title", label: "Title", required: true }, { type: "textarea", name: "text", label: "Text", rows: 2, required: true },
        ] },
      ] },
      { type: "group", name: "team", label: "Team preview", fields: [
        { type: "checkbox", name: "enabled", label: "Show this section" },
        { type: "text", name: "eyebrow", label: "Small label" }, { type: "text", name: "title", label: "Title" },
      ] },
      { type: "group", name: "cta", label: "Closing call to action", fields: [
        { type: "checkbox", name: "enabled", label: "Show this section" },
        { type: "text", name: "title", label: "Title" }, { type: "textarea", name: "text", label: "Text", rows: 2 },
        { type: "text", name: "primaryLabel", label: "Main button label" }, { type: "text", name: "primaryHref", label: "Main button link" },
        { type: "text", name: "secondaryLabel", label: "Second button label" }, { type: "text", name: "secondaryHref", label: "Second button link" },
      ] },
    ] },
  ],
  pages: [
    { type: "group", name: "explore", label: "Explore page", fields: heading() },
    { type: "group", name: "team", label: "About page", fields: heading() },
    { type: "group", name: "concerts", label: "Events page", fields: heading() },
    { type: "group", name: "submissions", label: "Submissions page", fields: [
      ...heading(),
      { type: "text", name: "reviewTitle", label: "“After you submit” title", required: true },
      { type: "textarea", name: "reviewText", label: "“After you submit” text", rows: 3, required: true },
    ] },
    { type: "group", name: "contact", label: "Contact page", fields: [
      ...heading(),
      { type: "text", name: "email", label: "Contact email", required: true },
      { type: "text", name: "emailTitle", label: "Email card title", required: true },
      { type: "textarea", name: "emailIntro", label: "Email card text", rows: 2, required: true },
      { type: "text", name: "replyText", label: "Reply time note", required: true },
      { type: "text", name: "submissionsTitle", label: "Submissions card title", required: true },
      { type: "textarea", name: "submissionsText", label: "Submissions card text", rows: 2, required: true },
    ] },
    { type: "group", name: "browserMemory", label: "Browser Memory Pro page", fields: [
      ...heading(),
      { type: "text", name: "intro", label: "Tagline", required: true },
      { type: "strings", name: "features", label: "Feature list", itemLabel: "feature" },
      { type: "textarea", name: "activation", label: "Activation note", rows: 2, required: true },
    ] },
  ],
};

function heading(): Field[] {
  return [
    { type: "text", name: "title", label: "Page title", required: true },
    { type: "textarea", name: "description", label: "Introduction", rows: 3, required: true },
  ];
}
