import Link from "next/link";
import { offeringGroups } from "@/data/ecosystem";

import { getContent } from "@/lib/content/server";

export async function OfferingsGrid({ compact = false }: { compact?: boolean }) {
  const offerings = await getContent("offerings");
  return (
    <div className="studio-directory">
      {offeringGroups.map((group) => (
        <section key={group} className="studio-directory-group">
          {compact ? <h3>{group}</h3> : <h2>{group}</h2>}
          <ul>
            {offerings.filter((offering) => offering.group === group).map((offering) => (
              <li key={offering.slug}>
                <Link href={offering.path}>{offering.title}</Link>
                {!compact && <p>{offering.description}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
