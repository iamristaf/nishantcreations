import Link from "next/link";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata("Products", "Explore the apps, games, and browser tools made by Nishant Creations.", "/products");

export default async function ProductsPage() {
  const [offerings, additionalProducts] = await Promise.all([getContent("offerings"), getContent("products")]);
  const products = [...offerings.filter((offering) => offering.group === "Apps & games"), ...additionalProducts];

  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>Products</h1>
        <p>Apps, games, and browser tools from Nishant Creations.</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map(({ title, path, description }) => (
          <li key={path} className="auth-panel">
            <h2 className="text-xl font-semibold"><Link href={path} className="studio-text-link">{title}</Link></h2>
            <p className="text-ink-muted dark:text-night-muted">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
