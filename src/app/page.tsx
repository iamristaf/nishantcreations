import { BookCover } from "@/components/BookCover";
import Link from "next/link";
import { OfferingsGrid } from "@/components/OfferingsGrid";
import { getContent } from "@/lib/content/server";
import { AuthorSteps, EventsHighlight, FeaturedBooks, HomeCta, StatsBand, TeamPreview } from "@/components/home/HomeSections";
import { getCatalog } from "@/lib/catalog/store";
import { siteMetadata } from "@/lib/site-metadata";

const offBlocks = {
  stats: { enabled: false }, featuredBooks: { enabled: false, eyebrow: "", title: "", count: 6 }, events: { enabled: false, eyebrow: "", title: "" },
  steps: { enabled: false, eyebrow: "", title: "", items: [] }, team: { enabled: false, eyebrow: "", title: "" },
  cta: { enabled: false, title: "", text: "", primaryLabel: "", primaryHref: "", secondaryLabel: "", secondaryHref: "" },
};

export async function generateMetadata() {
  const home = await getContent("home");
  return {
    ...siteMetadata(home.title, home.description, "/"),
    title: { absolute: "Nishant Creations | " + home.title },
  };
}

export default async function HomePage() {
  const [home, books, offerings, team, events] = await Promise.all([getContent("home"), getContent("books"), getContent("offerings"), getContent("team"), getCatalog("events")]);
  const featuredBooks = books.slice(0, 2);
  const blocks = home.blocks ?? offBlocks;

  return (
    <>
      <section className="studio-container studio-hero">
        <div>
          <p className="studio-kicker">{home.kicker}</p>
          <h1>{home.title}</h1>
          <p className="studio-hero-intro">{home.description}</p>
          <div className="studio-actions">
            {home.actions.map(({ href, label }, index) => (
              <Link key={href} href={href} className={index === 0 ? "btn-primary" : "btn-secondary"}>{label}</Link>
            ))}
          </div>
        </div>
        {featuredBooks.length > 0 && (
          <figure className="studio-books">
            <div className="studio-book-covers">
              {featuredBooks.map((book, index) => (
                <Link key={book.id} href={`/catalogue/${book.id}`} prefetch={false}>
                  <BookCover book={book} sizes="(max-width: 480px) 35vw, (max-width: 767px) 24vw, 185px" priority={index === 0} />
                </Link>
              ))}
            </div>
            <figcaption>
              <Link href="/catalogue">{home.catalogueLabel}</Link>
              <Link href={home.catalogueLink.href}>{home.catalogueLink.label}</Link>
            </figcaption>
          </figure>
        )}
      </section>

      <StatsBand block={blocks.stats} stats={[
        { label: "Books published", value: books.length, tone: "tone-rose", icon: "book" },
        { label: "Projects & products", value: offerings.length, tone: "tone-amber", icon: "spark" },
        { label: "Live events", value: events.length, tone: "tone-indigo", icon: "event" },
        { label: "Team members", value: team.length, tone: "tone-teal", icon: "team" },
      ]} />

      <section id="what-we-do" className="studio-container studio-section">
        <h2 className="studio-section-title">{home.offeringsTitle}</h2>
        <OfferingsGrid compact />
      </section>

      <FeaturedBooks books={books} block={blocks.featuredBooks} />
      <EventsHighlight block={blocks.events} events={events} />
      <AuthorSteps block={blocks.steps} />
      <TeamPreview team={team} block={blocks.team} />

      {home.sections.length > 0 && (
        <div className="studio-container studio-next">
          {home.sections.map((section, index) => (
            <section key={index}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {section.links.map(({ href, label }) => (
                  <Link key={href} href={href} className="studio-text-link">{label}</Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      <HomeCta block={blocks.cta} />
    </>
  );
}
