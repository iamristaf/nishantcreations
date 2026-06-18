import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-32 flex flex-col items-center text-center">
      <p className="font-serif text-8xl text-rule font-medium mb-6">404</p>
      <p className="editorial-label mb-4">Page Not Found</p>
      <h1 className="font-serif text-3xl md:text-4xl text-ink font-medium mb-5">
        This page doesn't exist.
      </h1>
      <p className="text-sm text-ink-muted font-sans max-w-sm mb-8 leading-relaxed">
        The page you are looking for may have been moved, renamed, or may never have existed.
      </p>
      <div className="flex gap-4">
        <Link href="/" className="btn-primary">Return Home</Link>
        <Link href="/contact" className="btn-secondary">Contact Us</Link>
      </div>
    </div>
  );
}
