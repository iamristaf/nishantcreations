import Link from "next/link";
import { getContent } from "@/lib/content/server";
import { BookCover } from "./BookCover";

export async function BookCatalogue({ compact = false }: { compact?: boolean }) {
  const books = await getContent("books");
  if (!books.length) return <p className="text-ink-muted dark:text-night-muted">No books are currently listed.</p>;

  if (compact) {
    return (
      <section className="studio-detail-section">
        <h2>Published books</h2>
        <ul className="divide-y divide-rule dark:divide-night-rule">
          {books.map((book) => (
            <li key={book.id} className="py-3">
              <Link href={`/catalogue/${book.id}`} className="studio-text-link" prefetch={false}>{book.title}</Link>
              <p className="text-sm">{book.author} · {book.publishedYear} · {book.genre}</p>
            </li>
          ))}
        </ul>
        <Link href="/catalogue" className="btn-secondary mt-4">View the book catalogue</Link>
      </section>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
      {books.map((book) => (
        <li key={book.id} className="min-w-0">
          <Link href={`/catalogue/${book.id}`} className="group block" prefetch={false}>
            <div className="book-shelf">
              <BookCover book={book} sizes="(max-width: 639px) 35vw, (max-width: 1023px) 23vw, 156px" className="book-cover" />
            </div>
            <h2 className="mt-3 break-words font-semibold group-hover:text-accent">{book.title}</h2>
            <p className="mt-1 text-sm text-ink-muted dark:text-night-muted">{book.author}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
