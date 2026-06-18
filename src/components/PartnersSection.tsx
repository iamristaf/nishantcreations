import { partners } from "@/data/partners";

export function PartnersSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="editorial-label mb-4">Distribution Network</p>
        <div className="section-rule mb-6" />
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-ink leading-tight max-w-sm">
            Where Your Book Will Live
          </h2>
          <p className="text-sm text-ink-muted font-sans max-w-sm leading-relaxed">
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
            className="border border-rule bg-white flex items-center justify-center px-5 py-4 group hover:border-ink hover:bg-paper-soft transition-all duration-200"
          >
            <span className="text-sm font-sans font-medium text-ink-muted group-hover:text-ink transition-colors text-center leading-tight">
              {partner.name}
            </span>
          </a>
        ))}
      </div>

      <p className="text-xs text-ink-light font-sans mt-4">
        Partner logos will appear here once distribution agreements are active.
      </p>
    </section>
  );
}