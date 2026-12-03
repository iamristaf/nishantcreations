import { BookCatalogue } from "@/components/BookCatalogue";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata("Book catalogue", "Explore books published by Nishant Creations, read each synopsis, and find where to read them.", "/catalogue");

export default function CataloguePage() {
  return (
    <div className="studio-container studio-content">
      <header className="studio-page-heading">
        <h1>Book catalogue</h1>
        <p>Explore books from Nishant Creations. Select a title to read its synopsis and see where it’s available.</p>
      </header>
      <BookCatalogue />
    </div>
  );
}
