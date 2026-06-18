import type { Metadata } from "next";
import Image from "next/image";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the authors, cover designers, illustrators, and editors behind Nishant Creations.",
};

function ProfilePlaceholder({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-full h-full bg-paper-soft flex items-center justify-center">
      <span className="font-serif text-3xl text-ink-muted font-medium">
        {initials}
      </span>
    </div>
  );
}

function TwitterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WebsiteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Page Header */}
      <div className="mb-14 pb-10 border-b border-rule">
        <p className="editorial-label mb-4">The People</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink leading-tight">
            Our Team
          </h1>
          <p className="text-sm text-ink-muted font-sans max-w-sm leading-relaxed">
            The authors, designers, illustrators, and editors who make Nishant Creations possible.
          </p>
        </div>
      </div>

      {/* Team Grid */}
      {team.length === 0 ? (
        <div className="flex flex-col items-center text-center py-24 border border-rule">
          <p className="font-serif text-xl text-ink font-medium mb-2">
            Team profiles coming soon
          </p>
          <p className="text-sm text-ink-muted font-sans">
            We are putting together our team page. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="border border-rule bg-white flex flex-col">
              {/* Profile image or placeholder */}
              <div className="relative w-full aspect-square bg-paper-soft border-b border-rule overflow-hidden">
                {member.profileImage ? (
                  <Image
                    src={member.profileImage}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <ProfilePlaceholder name={member.name} />
                )}
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <p className="editorial-label mb-2">{member.role}</p>
                  <h2 className="font-serif text-xl font-medium text-ink leading-tight">
                    {member.name}
                  </h2>
                </div>

                {member.bio && (
                  <p className="text-sm text-ink-muted font-sans font-light leading-relaxed mb-6">
                    {member.bio}
                  </p>
                )}

                {/* Socials */}
                {member.socials && (
                  <div className="mt-auto flex items-center gap-3 pt-4 border-t border-rule">
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-light hover:text-ink transition-colors"
                        aria-label="Twitter"
                      >
                        <TwitterIcon />
                      </a>
                    )}
                    {member.socials.instagram && (
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-light hover:text-ink transition-colors"
                        aria-label="Instagram"
                      >
                        <InstagramIcon />
                      </a>
                    )}
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-light hover:text-ink transition-colors"
                        aria-label="LinkedIn"
                      >
                        <LinkedInIcon />
                      </a>
                    )}
                    {member.socials.website && (
                      <a
                        href={member.socials.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-light hover:text-ink transition-colors"
                        aria-label="Website"
                      >
                        <WebsiteIcon />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}