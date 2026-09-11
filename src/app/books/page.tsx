"use client";

import Image from "next/image";
import { useState } from "react";
import { books } from "@/data/books";

const NC_APP_URL =
  "https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT";

function ExternalLinkIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M6 1v7M3 5.5l3 3 3-3M2 11h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Collect unique genres
const allGenres = ["All", ...Array.from(new Set(books.map((b) => b.genre.split("/")[0].trim())))];

export default function BooksPage() {
  const [activeGenre, setActiveGenre] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered =
    activeGenre === "All"
      ? books
      : books.filter((b) => b.genre.includes(activeGenre));

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="mb-10 pb-8 border-b border-rule dark:border-[#1E1E1E]">
        <p className="editorial-label mb-3">Published Works</p>
        <div className="section-rule mb-5" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
            Our Library
          </h1>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-xs leading-relaxed">
            {books.length} title{books.length !== 1 ? "s" : ""} — each personally reviewed and published by our editorial team.
          </p>
        </div>
      </div>

      {/* Genre filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {allGenres.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGenre(g)}
            className={`px-3 py-1.5 text-xs font-sans font-medium border transition-colors duration-150 ${
              activeGenre === g
                ? "bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink border-ink dark:border-[#E8E6E1]"
                : "border-rule dark:border-[#2A2A2A] text-ink-muted dark:text-[#6B7280] hover:border-ink dark:hover:border-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1]"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Books grid — library style */}
      {filtered.length === 0 ? (
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans py-16 text-center">
          No books in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filtered.map((book) => (
            <div
              key={book.id}
              className="group flex flex-col"
              onMouseEnter={() => setHoveredId(book.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Cover */}
              <div className="relative w-full aspect-[2/3] bg-paper-soft dark:bg-[#1A1A1A] overflow-hidden shadow-sm group-hover:shadow-md transition-shadow duration-200">
                <Image
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 17vw"
                />

                {/* Hover overlay with buy links */}
                <div
                  className={`absolute inset-0 bg-ink/90 dark:bg-[#0A0A0A]/92 flex flex-col justify-end p-3 transition-opacity duration-200 ${
                    hoveredId === book.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    <a
                      href={NC_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-2.5 py-1.5 bg-white text-ink text-[10px] font-sans font-medium hover:bg-paper-soft transition-colors"
                    >
                      <span>NC App</span>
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
                          className="flex items-center justify-between px-2.5 py-1.5 border border-white/30 text-white text-[10px] font-sans hover:bg-white/10 transition-colors"
                        >
                          <span>{link.platform}</span>
                          <ExternalLinkIcon />
                        </a>
                      ))}
                  </div>
                </div>
              </div>

              {/* Info below cover */}
              <div className="pt-2.5 pb-1">
                <span className="text-[9px] font-sans font-medium tracking-widest uppercase text-ink-light dark:text-[#4B5563] block mb-1 truncate">
                  {book.genre.split("/")[0].trim()} · {book.publishedYear}
                </span>
                <h2 className="font-serif text-sm text-ink dark:text-[#E8E6E1] font-medium leading-snug line-clamp-2 mb-0.5">
                  {book.title}
                </h2>
                <p className="text-[10px] font-sans text-ink-muted dark:text-[#6B7280] truncate">
                  {book.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom CTA */}
      <div className="mt-16 pt-10 border-t border-rule dark:border-[#1E1E1E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-lg text-ink dark:text-[#E8E6E1] font-medium mb-1">
            Want to see your story here?
          </p>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans">
            Submit your manuscript — selected stories are published for free.
          </p>
        </div>
        <a href="/submissions" className="btn-primary text-sm flex-shrink-0">
          Submit Your Story
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
