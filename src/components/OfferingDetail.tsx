import Link from "next/link";
import type { ContentValue } from "@/lib/content/definitions";
import { getContent } from "@/lib/content/server";
import { OfferingLink } from "@/components/OfferingLink";
import type { ReactNode } from "react";

export async function OfferingDetail({
  offering,
  children,
}: {
  offering: ContentValue<"offerings">[number];
  children?: ReactNode;
}) {
  const related = (await getContent("offerings")).filter((item) => item.group === offering.group && item.slug !== offering.slug);

  return (
    <div className="studio-container studio-content">
      <nav aria-label="Breadcrumb" className="studio-breadcrumb">
        <Link href={offering.path.startsWith("/products/") ? "/products" : "/explore"}>{offering.path.startsWith("/products/") ? "Products" : "Explore"}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{offering.title}</span>
      </nav>
      <header className="studio-page-heading">
        <h1>{offering.title}</h1>
        <p>{offering.description}</p>
        <div className="studio-actions">
          {offering.actions.map((action, index) => (
            <OfferingLink
              key={action.href}
              href={action.href}
              external={action.href.startsWith("https://")}
              className={index ? "btn-secondary" : "btn-primary"}
            >
              {action.label}
            </OfferingLink>
          ))}
        </div>
      </header>

      <div className="studio-detail-layout">
        <div>
          {offering.sections.map((section) => (
            <section className="studio-detail-section" key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          {children}
        </div>
        <aside className="studio-related" aria-label="Related projects">
          <h2>More in {offering.group.toLowerCase()}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}><Link href={item.path}>{item.title}</Link></li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
