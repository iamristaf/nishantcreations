import Link from "next/link";
import { OfferingsGrid } from "@/components/OfferingsGrid";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

export async function generateMetadata() {
  const { explore } = await getContent("pages");
  return siteMetadata(explore.title, explore.description, "/explore");
}

export default async function ExplorePage() {
  const { explore } = await getContent("pages");
  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>{explore.title}</h1>
        <p>{explore.description}</p>
        <div className="studio-actions">
          <Link href="/catalogue" className="btn-primary">Browse books</Link>
          <Link href="/products" className="btn-secondary">Browse products</Link>
        </div>
      </header>
      <OfferingsGrid />
    </div>
  );
}
