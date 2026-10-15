import type { Metadata } from "next";
import Link from "next/link";
import { AwardsVoteSection } from "@/components/AwardsVoteSection";
import { OfferingsGrid } from "@/components/OfferingsGrid";
import { OfferingLink } from "@/components/OfferingLink";
import { ArrowIcon } from "@/components/ArrowIcon";
import { PartnersSection } from "@/components/PartnersSection";
import { APP_DOWNLOAD_URL, URLS, offerings } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "Nishant Creations — Books, Audio, Apps, Games & More",
  description:
    "Nishant Creations is an independent studio: we publish books, tell audio stories, and build apps, games, browser extensions and tools for readers, writers and creators.",
};

const Divider = () => <div className="border-t border-rule dark:border-[#1E1E1E]" />;

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="editorial-label mb-6">Nishant Creations · Independent Studio</p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-ink dark:text-[#E8E6E1] leading-[1.08] tracking-tight mb-6">
              Stories, Software<br />
              <em className="not-italic text-ink-muted dark:text-[#6B7280]">and Sound,</em><br />
              Made Independently.
            </h1>
            <p className="text-base md:text-lg text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed max-w-xl mb-10">
              We publish books, narrate audio stories, and build apps, games and tools. Everything here is made by a small team that loves making things.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#what-we-do" className="btn-primary text-sm">
                Explore What We Do
                <ArrowIcon size={14} />
              </a>
              <Link href="https://store.iamristaf.in" className="btn-secondary text-sm">
                Browse Our Books
              </Link>
            </div>
          </div>

          {/* Index panel */}
          <div className="lg:col-span-5">
            <div className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-7">
              <p className="editorial-label mb-5">Quick Index</p>
              <ul className="flex flex-col">
                {offerings.map((o, i) => (
                  <li key={o.id} className="border-t border-rule dark:border-[#1E1E1E] first:border-t-0">
                    <OfferingLink
                      href={o.href}
                      external={o.external}
                      className="group flex items-center gap-4 py-2.5"
                    >
                      <span className="font-sans text-[11px] tabular-nums text-ink-light dark:text-[#4B5563] w-5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-base text-ink dark:text-[#E8E6E1] flex-1">{o.title}</span>
                      <span className="text-ink-light dark:text-[#4B5563] group-hover:text-ink dark:group-hover:text-[#E8E6E1] group-hover:translate-x-1 transition-all">
                        <ArrowIcon />
                      </span>
                    </OfferingLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <AwardsVoteSection />

      <OfferingsGrid />

      <Divider />

      {/* Publishing */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="editorial-label mb-4">Where It Started</p>
            <div className="section-rule mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
              Writing and Publishing Books
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
              Books are still the heart of Nishant Creations. We publish our own titles and give new authors a path to readers worldwide.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="border border-ink dark:border-[#E8E6E1] bg-ink dark:bg-[#E8E6E1] p-7 flex flex-col gap-4">
              <div>
                <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-400 dark:text-ink-muted mb-3" style={{ letterSpacing: "0.18em" }}>
                  Free Publishing · Open Now
                </p>
                <h3 className="font-serif text-xl text-white dark:text-ink font-medium leading-tight mb-3">
                  Submit Your Story
                </h3>
                <p className="text-sm text-gray-300 dark:text-ink-muted font-sans font-light leading-relaxed">
                  Send us your novel, poem, book or short story. Selected stories are published free, and you keep the copyright.
                </p>
              </div>
              <Link
                href="/submissions"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-ink text-ink dark:text-white text-xs font-sans font-medium tracking-wide hover:bg-paper-soft dark:hover:bg-ink-muted transition-colors duration-200 w-fit mt-auto"
              >
                Submit Now
                <ArrowIcon />
              </Link>
            </div>

            <div className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A] p-7 flex flex-col gap-4">
              <div>
                <p className="editorial-label mb-3">Catalogue</p>
                <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">
                  Our Books
                </h3>
                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
                  Explore every title we have published and find where to read it.
                </p>
              </div>
              <Link href="https://store.iamristaf.in" className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto">
                View Books
                <ArrowIcon />
              </Link>
            </div>

            <div className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-7 flex flex-col gap-4">
              <div>
                <p className="editorial-label mb-3">People</p>
                <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">
                  The Team
                </h3>
                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
                  Meet the people who write, edit, design and build everything here.
                </p>
              </div>
              <Link href="/team" className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto">
                Meet the Team
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Listen, read, join */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="editorial-label mb-4">Listen · Read · Join</p>
          <div className="section-rule mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight max-w-lg">
            Stories you can hear, read and be part of.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              label: "Audio Stories",
              title: "Listen to our stories",
              body: "Narrated audio stories for everyone. Put your headphones on and press play.",
              cta: "Listen Now",
              href: URLS.audioStories,
              tone: "bg-paper-warm dark:bg-[#111111]",
            },
            {
              label: "Blogs",
              title: "Read our blog",
              body: "Writing from the studio: ideas, updates and the stories behind what we make.",
              cta: "Read the Blog",
              href: URLS.blogs,
              tone: "bg-white dark:bg-[#0A0A0A]",
            },
            {
              label: "Podcast",
              title: "Join our podcast",
              body: "Fill out a short form to become part of an upcoming episode as a guest.",
              cta: "Fill the Form",
              href: URLS.podcast,
              tone: "bg-paper-warm dark:bg-[#111111]",
            },
          ].map((c) => (
            <div key={c.label} className={`border border-rule dark:border-[#1E1E1E] ${c.tone} p-7 flex flex-col gap-4`}>
              <div>
                <p className="editorial-label mb-3">{c.label}</p>
                <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">{c.title}</h3>
                <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">{c.body}</p>
              </div>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto">
                {c.cta}
                <ArrowIcon />
              </a>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* Apps, games and tools */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="editorial-label mb-4">Built By Us</p>
            <div className="section-rule mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-5">
              Apps, Games and Tools
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">
              Alongside the books, we design and build software. All of it is made in-house.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                label: "Android App",
                title: "Nishant Creations App",
                body: "All our books, listed in one app. Read, discover and keep your library with you.",
                cta: "Download APK",
                href: APP_DOWNLOAD_URL,
                external: true,
              },
              {
                label: "Browser Extension",
                title: "Browser Memory",
                body: "See where your time online goes. 100% on-device, with a one-time payment for lifetime Pro.",
                cta: "Get Browser Memory Pro",
                href: "/browser-memory/pro",
                external: false,
              },
              {
                label: "Game",
                title: "Cozy Colony",
                body: "An endless, relaxing city-builder. Grow your colony at your own pace.",
                cta: "Play Cozy Colony",
                href: URLS.game,
                external: true,
              },
              {
                label: "Notes Platform",
                title: "Notes Sharing",
                body: "Upload, share and find study notes on a platform made by our team.",
                cta: "Open Notes",
                href: URLS.notes,
                external: true,
              },
            ].map((c) => (
              <div key={c.title} className="border border-rule dark:border-[#1E1E1E] bg-paper-warm dark:bg-[#111111] p-7 flex flex-col gap-4">
                <div>
                  <p className="editorial-label mb-3">{c.label}</p>
                  <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-3">{c.title}</h3>
                  <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light leading-relaxed">{c.body}</p>
                </div>
                <OfferingLink href={c.href} external={c.external} className="btn-secondary text-xs py-2.5 px-4 w-fit mt-auto">
                  {c.cta}
                  <ArrowIcon />
                </OfferingLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <p className="editorial-label mb-4">About Us</p>
            <div className="section-rule mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight">
              About Nishant Creations
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-loose">
              Nishant Creations began as a home for writers and readers. It has since grown into an independent studio that publishes books, produces audio stories, and builds apps, games, extensions and tools.
            </p>
            <p className="text-base text-ink-muted dark:text-[#6B7280] font-sans font-light leading-loose mt-4">
              What has not changed is how we work: independently, personally, and with real people reading every submission and using everything we ship. Questions, ideas or collaborations are always welcome.
            </p>
            <Link href="/contact" className="btn-secondary text-sm mt-8">
              Get in Touch
              <ArrowIcon size={14} />
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      <PartnersSection />
    </>
  );
}
