import Image from "next/image";
import type { Book } from "@/data/books";
import cover0 from "../../public/books/1.jpg";
import cover1 from "../../public/books/2.jpeg";
import cover2 from "../../public/books/BB2.jpg";
import cover3 from "../../public/books/HLGTM.jpg";
import cover4 from "../../public/books/Shukran.png";
import cover5 from "../../public/books/Whispers.png";
import cover6 from "../../public/books/bb.jpg";
import cover7 from "../../public/books/bb2.png";
import cover8 from "../../public/books/oversea.jpg";
import cover9 from "../../public/books/rotvmraw.png";
import cover10 from "../../public/books/tcotm.jpg";
import cover11 from "../../public/books/undersea.png";
import cover12 from "../../public/books/vim.png";
import type { StaticImageData } from "next/image";
const bundledCovers: Record<string, StaticImageData> = {
  "/books/1.jpg": cover0,
  "/books/2.jpeg": cover1,
  "/books/BB2.jpg": cover2,
  "/books/HLGTM.jpg": cover3,
  "/books/Shukran.png": cover4,
  "/books/Whispers.png": cover5,
  "/books/bb.jpg": cover6,
  "/books/bb2.png": cover7,
  "/books/oversea.jpg": cover8,
  "/books/rotvmraw.png": cover9,
  "/books/tcotm.jpg": cover10,
  "/books/undersea.png": cover11,
  "/books/vim.png": cover12,
};

/** Browser-usable address for a cover. Bundled covers live outside /public/books, which redirects to the store. */
export function coverUrl(path: string) {
  return bundledCovers[path]?.src ?? path;
}

export function BookCover({ book, className, sizes, priority = false }: {
  book: Book;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={bundledCovers[book.coverImage] ?? book.coverImage}
      alt={`${book.title} book cover`}
      width={210}
      height={335}
      sizes={sizes}
      className={className}
      unoptimized={book.coverImage.startsWith("https://")}
      priority={priority}
    />
  );
}
