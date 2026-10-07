import { offerings } from "@/data/ecosystem";
import { ArrowIcon } from "@/components/ArrowIcon";
import { OfferingLink } from "@/components/OfferingLink";

export function OfferingsGrid() {
  return (
    <section id="what-we-do" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-20">
      <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="editorial-label mb-4">What We Do</p>
          <div className="section-rule mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight max-w-md">
            Nine things, one studio.
          </h2>
        </div>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans font-light max-w-sm leading-relaxed">
          Nishant Creations started with books. Today it is books, audio, apps, games, tools and a community around all of them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule dark:border-[#1E1E1E]">
        {offerings.map((o, i) => (
          <OfferingLink
            key={o.id}
            href={o.href}
            external={o.external}
            className="group relative flex flex-col gap-4 p-7 border-r border-b border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A] hover:bg-ink dark:hover:bg-[#E8E6E1] transition-colors duration-300"
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-[11px] tabular-nums text-ink-light dark:text-[#4B5563] group-hover:text-white/50 dark:group-hover:text-ink/50 transition-colors">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="text-[10px] font-sans font-medium uppercase text-ink-muted dark:text-[#6B7280] group-hover:text-white/60 dark:group-hover:text-ink/60 transition-colors"
                style={{ letterSpacing: "0.18em" }}
              >
                {o.label}
              </span>
            </div>
            <h3 className="font-serif text-xl font-medium text-ink dark:text-[#E8E6E1] group-hover:text-white dark:group-hover:text-ink leading-tight transition-colors">
              {o.title}
            </h3>
            <p className="text-sm font-sans font-light leading-relaxed text-ink-muted dark:text-[#6B7280] group-hover:text-white/70 dark:group-hover:text-ink/70 transition-colors">
              {o.description}
            </p>
            <span className="mt-auto pt-2 inline-flex items-center gap-2 text-xs font-sans font-medium text-ink dark:text-[#E8E6E1] group-hover:text-white dark:group-hover:text-ink transition-all group-hover:gap-3">
              {o.cta}
              <ArrowIcon />
            </span>
          </OfferingLink>
        ))}
      </div>
    </section>
  );
}
