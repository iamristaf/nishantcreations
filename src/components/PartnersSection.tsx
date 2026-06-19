import { partners } from "@/data/partners";

export function PartnersSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="editorial-label mb-4">Distribution Network</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink dark:text-[#E8E6E1] leading-tight max-w-sm">
            Where Your Book Will Live
          </h2>
          <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans max-w-sm leading-relaxed">
            Books published through Nishant Creations are distributed across all major global reading platforms.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {partners.map((partner) => (
          <a
            key={partner.name}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-rule dark:border-[#1E1E1E] bg-white dark:bg-[#111111] flex items-center justify-center px-5 py-4 group hover:border-ink dark:hover:border-[#6B7280] hover:bg-paper-soft dark:hover:bg-[#1A1A1A] transition-all duration-200"
          >
            <span className="text-sm font-sans font-medium text-ink-muted dark:text-[#6B7280] group-hover:text-ink dark:group-hover:text-[#E8E6E1] transition-colors text-center leading-tight">
              {partner.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}