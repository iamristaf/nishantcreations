import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Feather, MailCheck, PenLine, Sparkles, Users } from "lucide-react";
import { BookCover } from "@/components/BookCover";
import { initials, toneFor } from "@/lib/initials";
import type { ContentValue } from "@/lib/content/definitions";
import type { CatalogItem } from "@/lib/catalog/store";
import type { Book } from "@/data/books";
import type { TeamMember } from "@/data/team";

type Blocks = NonNullable<ContentValue<"home">["blocks"]>;
const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });

export function StatsBand({ stats, block }: { stats: { label: string; value: number; tone: string; icon: "book" | "spark" | "event" | "team" }[]; block: Blocks["stats"] }) {
  if (!block.enabled) return null;
  const icons = { book: BookOpen, spark: Sparkles, event: CalendarDays, team: Users };
  return (
    <section className="studio-container home-stats" aria-label="Studio at a glance">
      {stats.map(({ icon, ...s }) => {
        const Icon = icons[icon];
        return (
          <div key={s.label} className={`home-stat ${s.tone}`}>
            <span className="icon-chip"><Icon size={22} aria-hidden="true" /></span>
            <div><strong>{s.value}+</strong><span>{s.label}</span></div>
          </div>
        );
      })}
    </section>
  );
}

export function FeaturedBooks({ books, block }: { books: Book[]; block: Blocks["featuredBooks"] }) {
  if (!block.enabled || books.length === 0) return null;
  books = books.slice(0, block.count);
  return (
    <section className="studio-container studio-section">
      <div className="home-heading">
        <div><p className="home-eyebrow tone-rose">{block.eyebrow}</p><h2 className="studio-section-title !mb-0">{block.title}</h2></div>
        <Link href="/catalogue" className="home-link">Browse the catalogue <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <ul className="home-books">
        {books.map((book) => (
          <li key={book.id}>
            <Link href={`/catalogue/${book.id}`} prefetch={false} className="home-book">
              <BookCover book={book} sizes="(max-width: 640px) 45vw, 200px" />
              <span className="home-book-meta">
                <strong>{book.title}</strong>
                <span>{book.genre}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EventsHighlight({ block, events }: { block: Blocks["events"]; events: CatalogItem<"events">[] }) {
  const upcoming = events.filter((event) => event.status !== "ended").sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).slice(0, 2);
  if (!block.enabled || upcoming.length === 0) return null;
  return (
    <section className="studio-container studio-section">
      <div className="home-heading">
        <div><p className="home-eyebrow tone-indigo">{block.eyebrow}</p><h2 className="studio-section-title !mb-0">{block.title}</h2></div>
        <Link href="/concerts" className="home-link">All events <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className={`grid gap-5 ${upcoming.length > 1 ? "md:grid-cols-2" : ""}`}>
        {upcoming.map((event) => (
          <Link key={event.slug} href={`/concerts/${event.slug}`} prefetch={false} className="home-event tone-indigo">
            <span className="home-event-badge">{event.status === "live" ? "Live now" : "Upcoming"}</span>
            <h3>{event.title}</h3>
            {event.subtitle && <p className="home-event-sub">{event.subtitle}</p>}
            <p className="home-event-meta"><CalendarDays size={16} aria-hidden="true" /> {dateFormat.format(new Date(event.date))}{event.city ? ` · ${event.city}` : event.platformLabel ? ` · ${event.platformLabel}` : ""}</p>
            <span className="home-link">Get details <ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const stepStyles = [{ icon: PenLine, tone: "tone-amber" }, { icon: MailCheck, tone: "tone-teal" }, { icon: Feather, tone: "tone-rose" }];

export function AuthorSteps({ block }: { block: Blocks["steps"] }) {
  if (!block.enabled || block.items.length === 0) return null;
  return (
    <section className="studio-container studio-section">
      <div className="home-heading">
        <div><p className="home-eyebrow tone-teal">{block.eyebrow}</p><h2 className="studio-section-title !mb-0">{block.title}</h2></div>
      </div>
      <ol className="grid gap-5 md:grid-cols-3">
        {block.items.map((step, index) => {
          const { icon: Icon, tone } = stepStyles[index % stepStyles.length];
          return (
            <li key={step.title} className={`home-step ${tone}`}>
              <span className="home-step-no">0{index + 1}</span>
              <span className="icon-chip"><Icon size={22} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function TeamPreview({ team, block }: { team: TeamMember[]; block: Blocks["team"] }) {
  if (!block.enabled || team.length === 0) return null;
  return (
    <section className="studio-container studio-section">
      <div className="home-heading">
        <div><p className="home-eyebrow tone-sage">{block.eyebrow}</p><h2 className="studio-section-title !mb-0">{block.title}</h2></div>
        <Link href="/team" className="home-link">Our team <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
      <ul className="home-team">
        {team.slice(0, 4).map((member) => (
          <li key={member.id} className="home-person">
            <span className={`avatar avatar-lg ${toneFor(member.name)}`} aria-hidden="true">{initials(member.name)}</span>
            <strong>{member.name}</strong>
            <span>{member.role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomeCta({ block }: { block: Blocks["cta"] }) {
  if (!block.enabled || !block.title) return null;
  return (
    <section className="studio-container pb-14 pt-4 lg:pb-20">
      <div className="home-cta">
        <div>
          <h2>{block.title}</h2>
          {block.text && <p>{block.text}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {block.primaryLabel && block.primaryHref && <Link href={block.primaryHref} className="btn-primary">{block.primaryLabel}</Link>}
          {block.secondaryLabel && block.secondaryHref && <Link href={block.secondaryHref} className="btn-secondary">{block.secondaryLabel}</Link>}
        </div>
      </div>
    </section>
  );
}
