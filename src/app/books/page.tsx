import { redirect } from "next/navigation";

// The catalogue now lives at /catalogue and is managed from the admin panel.
export default function BooksPage() {
  redirect("/catalogue");
}
