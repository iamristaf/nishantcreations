import type { ReactNode } from "react";
import type { ContentValue } from "@/lib/content/definitions";
import { getContent } from "@/lib/content/server";

export async function ManagedLegalPage({ policy, children }: { policy: keyof ContentValue<"legal">; children: ReactNode }) {
  const legal = await getContent("legal");
  const page = legal[policy];
  if (!page) return <>{children}</>;

  return (
    <article className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>
      <div className="max-w-3xl">
        {page.sections.map((section, index) => (
          <section className="studio-detail-section" key={index} id={section.anchor}>
            <h2>{section.title}</h2>
            <p className="whitespace-pre-line">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
