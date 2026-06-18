import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-white border-t border-rule mt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Nishant Creations Logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="font-serif text-base font-semibold text-ink tracking-tight">
                Nishant Creations
              </span>
            </Link>
            <p className="text-sm text-ink-muted leading-relaxed">
              An independent publishing initiative focused on discovering unique voices and helping new authors reach readers worldwide.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="editorial-label mb-4">Navigation</p>
            <nav className="flex flex-col gap-2.5">
              <Link href="/" className="text-sm text-ink-muted hover:text-ink transition-colors">Home</Link>
              <Link href="/books" className="text-sm text-ink-muted hover:text-ink transition-colors">Books</Link>
              <Link href="/team" className="text-sm text-ink-muted hover:text-ink transition-colors">Team</Link>
              <Link href="/submit" className="text-sm text-ink-muted hover:text-ink transition-colors">Submit Your Story</Link>
              <Link href="/contact" className="text-sm text-ink-muted hover:text-ink transition-colors">Contact</Link>
            </nav>
          </div>

          {/* App */}
          <div>
            <p className="editorial-label mb-4">App</p>
            <nav className="flex flex-col gap-2.5">
              <a
                href="https://drive.google.com/uc?export=download&id=1uipYkVUy7kE56-uANdDDC8QEZnAxP5sT"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ink-muted hover:text-ink transition-colors"
              >
                Download Android App
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="editorial-label mb-4">Legal</p>
            <nav className="flex flex-col gap-2.5">
              <Link href="/terms" className="text-sm text-ink-muted hover:text-ink transition-colors">Terms & Conditions</Link>
              <Link href="/privacy" className="text-sm text-ink-muted hover:text-ink transition-colors">Privacy Policy</Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-rule pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-light font-sans">
            {new Date().getFullYear()} Nishant Creations. All rights reserved.
          </p>
          <p className="text-xs text-ink-light font-sans">
            Independent Publishing · Est. 2026
          </p>
        </div>
      </div>
    </footer>
  );
}