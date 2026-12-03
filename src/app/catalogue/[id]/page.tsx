import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/BookCover";
import { getContent } from "@/lib/content/server";
import { siteMetadata } from "@/lib/site-metadata";

type BookRoute = { params: Promise<{ id: string }> };

async function getBook(params: BookRoute["params"]) {
  const { id } = await params;
  const book = (await getContent("books")).find((entry) => entry.id === id);
  if (!book) notFound();
  return book;
}

export async function generateMetadata({ params }: BookRoute) {
  const book = await getBook(params);
  return siteMetadata(book.title, book.shortDescription, `/catalogue/${book.id}`);
}

export default async function BookPage({ params }: BookRoute) {
  const book = await getBook(params);
  const readingLinks = book.buyLinks.filter(({ url }) => url !== "#");

  return (
    <div className="studio-container studio-content">
      <nav className="studio-breadcrumb" aria-label="Breadcrumb"><Link href="/catalogue">Book catalogue</Link></nav>
      <article className="book-detail">
        <div className="book-shelf">
          <BookCover book={book} sizes="(max-width: 767px) 180px, 260px" className="book-cover" priority />
        </div>
        <div className="min-w-0">
          <header className="studio-page-heading">
            <p className="eyebrow !mt-0 mb-3">{book.genre}</p>
            <h1 className="break-words">{book.title}</h1>
            <p>By {book.author}</p>
          </header>
          <section className="studio-detail-section">
            <h2>About the book</h2>
            <p className="whitespace-pre-wrap">{book.shortDescription}</p>
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div><dt className="form-label">Language</dt><dd>{book.language}</dd></div>
              <div><dt className="form-label">Published</dt><dd>{book.publishedYear}</dd></div>
            </dl>
          </section>
          {readingLinks.length > 0 && (
            <section className="studio-detail-section">
              <h2>Where to read</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {readingLinks.map(({ platform, url }) => <li key={`${platform}:${url}`}><a href={url} className="btn-secondary">{platform}</a></li>)}
              </ul>
            </section>
          )}
        </div>
      </article>
    </div>
  );
}
