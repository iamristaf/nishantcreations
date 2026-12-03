import Link from "next/link";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";
import { PurchaseFlow } from "./PurchaseFlow";
import { PRO_PRICE_INR } from "@/lib/pricing";

export async function generateMetadata() {
  const { browserMemory: page } = await getContent("pages");
  return siteMetadata(page.title, page.description, "/browser-memory/pro");
}

export default async function BrowserMemoryProPage() {
  const { browserMemory: page } = await getContent("pages");
  return (
    <div className="studio-container studio-content">
      <nav aria-label="Breadcrumb" className="studio-breadcrumb">
        <Link href="/explore/browser-memory">Browser Memory</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Pro</span>
      </nav>
      <header className="studio-page-heading">
        <span className="studio-kicker">
          {page.intro}
        </span>
        <h1>{page.title}</h1>
        <p className="text-ink-muted dark:text-night-muted mt-3 max-w-2xl">
          {page.description}
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
        <ul className="card-bordered grid gap-3">
          {page.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span className="text-accent" aria-hidden="true">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="card-bordered">
          <PurchaseFlow priceInr={PRO_PRICE_INR} />
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-muted dark:text-night-muted">
        {page.activation}
      </p>
    </div>
  );
}
