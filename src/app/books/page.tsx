import type { Metadata } from "next";
import Image from "next/image";
import { books } from "@/data/books";

export const metadata: Metadata = {
  title: "Books",
  description: "Browse all books published through Nishant Creations.",
};

const NC_APP_URL = "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT";

function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 1v7M3 5.5l3 3 3-3M2 11h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BooksPage() {
  const hasBooks = books.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-14 pb-10 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-4">Published Works</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
            Our Books
          </h1>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-sm leading-relaxed">
            Every book here has been personally reviewed and published by the Nishant Creations editorial team.
          </p>
        </div>
      </div>

      {!hasBooks && (
        <div className="flex flex-col items-center text-center py-24 border border-rule dark:border-[#1E1E1E]">
          <div className="w-12 h-12 border border-rule dark:border-[#2A2A2A] flex items-center justify-center mb-6">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 2h9l3 3v13H4V2z" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M13 2v4h3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M7 9h6M7 12h4" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <p className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-2">
            No books published yet
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-xs leading-relaxed">
            Our first titles are on their way. Submit your story to be among the first published authors.
          </p>
          <a href="/submit" className="btn-primary mt-8 text-sm">
            Submit Your Story
          </a>
        </div>
      )}

      {hasBooks && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book) => (
            <div key={book.id} className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] flex flex-col">
              <div className="relative w-full aspect-[2/3] bg-paper-soft dark:bg-[#1A1A1A] border-b border-rule dark:border-[#1E1E1E] overflow-hidden">
                <Image
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="editorial-label">{book.genre}</span>
                    <span className="text-rule dark:text-[#2A2A2A]">·</span>
                    <span className="editorial-label">{book.language}</span>
                    <span className="text-rule dark:text-[#2A2A2A]">·</span>
                    <span className="editorial-label">{book.publishedYear}</span>
                  </div>
                  <h2 className="font-serif text-xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-1">
                    {book.title}
                  </h2>
                  <p className="text-xs font-sans text-ink-muted dark:text-[#6B7280] tracking-wide">
                    by {book.author}
                  </p>
                </div>

                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed mb-6">
                  {book.shortDescription}
                </p>

                <div className="mt-auto">
                  <p className="editorial-label mb-3">Read or Buy</p>
                  <div className="flex flex-col gap-2">
                    <a
                      href={NC_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-3 bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink text-xs font-sans font-medium hover:bg-ink-muted dark:hover:bg-white transition-colors duration-200"
                    >
                      <span>Nishant Creations App</span>
                      <DownloadIcon />
                    </a>
                    {book.buyLinks
                      .filter((l) => !l.isAppDownload)
                      .map((link) => (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-4 py-2.5 border border-rule dark:border-[#2A2A2A] text-ink dark:text-[#E8E6E1] text-xs font-sans hover:border-ink dark:hover:border-[#6B7280] hover:bg-paper-soft dark:hover:bg-[#1A1A1A] transition-colors duration-200"
                        >
                          <span>{link.platform}</span>
                          <ExternalLinkIcon />
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}