import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper-warm mt-auto">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-accent font-sans mb-2">
              Independent Publishing
            </p>
            <h2 className="font-display text-2xl font-light text-ink mb-4">
              Nishant Creations
            </h2>
            <p className="text-sm text-ink-light font-sans leading-relaxed">
              Discovering unique stories and helping new authors reach readers worldwide.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-ink-muted font-sans font-medium mb-4">
              Navigation
            </p>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/submit", label: "Submit Story" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-light hover:text-ink transition-colors font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-ink-muted font-sans font-medium mb-4">
              Legal
            </p>
            <ul className="space-y-3">
              {[
                { href: "/terms", label: "Terms & Conditions" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-light hover:text-ink transition-colors font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-rule flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-light font-sans">
            © {year} Nishant Creations. All rights reserved.
          </p>
          <p className="text-xs text-ink-light font-sans">
            admin:{" "}
            <a
              href="mailto:entrocomedy@gmail.com"
              className="hover:text-ink transition-colors"
            >
              entrocomedy@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
