import Link from "next/link";
import Image from "next/image";
import type { ContentValue } from "@/lib/content/definitions";

export function Footer({ site }: { site: ContentValue<"site"> }) {
  return (
    <footer className="site-footer">
      <div className="studio-container">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link href="/" className="site-brand">
              <Image src={site.logo} className="site-brand-mark" alt="" width={34} height={34} />
              <span>{site.name}</span>
            </Link>
            <p>{site.tagline}</p>
          </div>
          {site.footer.map(({ title, links }) => (
            <nav aria-label={`${title} links`} key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="site-footer-bottom">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
