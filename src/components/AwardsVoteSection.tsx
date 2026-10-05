import { AWARDS_POLL_URL } from "@/components/AwardsPollBar";

const CATEGORIES = [
  "Book of the Year",
  "Best Cover of the Year",
  "Best Author",
  "Best Story",
  "And more",
];

export function AwardsVoteSection() {
  return (
    <section className="relative overflow-hidden bg-ink dark:bg-[#E8E6E1] text-white dark:text-ink">
      {/* Concentric rings, decorative */}
      <svg
        aria-hidden="true"
        className="absolute -right-24 -top-24 w-[480px] h-[480px] opacity-[0.08] animate-[awardSpin_60s_linear_infinite]"
        viewBox="0 0 400 400"
        fill="none"
        stroke="currentColor"
      >
        {[190, 150, 110, 70, 30].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} strokeWidth="1" strokeDasharray={r % 3 === 0 ? "2 6" : "none"} />
        ))}
        <path d="M200 10v380M10 200h380" strokeWidth="0.5" />
      </svg>

      {/* Sweeping shine line */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <div className="h-px w-1/3 bg-gradient-to-r from-transparent via-white dark:via-ink to-transparent animate-[awardSweep_4s_ease-in-out_infinite]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <p
            className="inline-flex items-center gap-3 text-xs font-sans font-medium uppercase text-white/60 dark:text-ink/60 mb-6"
            style={{ letterSpacing: "0.22em" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-white dark:bg-ink opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white dark:bg-ink" />
            </span>
            Voting Open Now
          </p>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight mb-6">
            The Awards<br />
            <em className="text-white/60 dark:text-ink/60">belong to the readers.</em>
          </h2>

          <p className="text-base md:text-lg font-sans font-light leading-relaxed text-white/70 dark:text-ink/70 max-w-xl mb-10">
            Which book defined the year? Which cover stopped you mid-scroll? Cast your vote
            and help decide the winners of our latest awards. It takes less than a minute.
          </p>

          <a
            href={AWARDS_POLL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-white dark:bg-ink text-ink dark:text-white text-sm font-sans font-medium tracking-wide transition-all duration-200 hover:gap-5"
            style={{ letterSpacing: "0.04em" }}
          >
            Cast Your Vote
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="md:col-span-5">
          <div className="border border-white/25 dark:border-ink/25 p-8 relative">
            <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-white dark:border-ink" aria-hidden="true" />
            <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-white dark:border-ink" aria-hidden="true" />
            <p
              className="text-xs font-sans font-medium uppercase text-white/60 dark:text-ink/60 mb-6"
              style={{ letterSpacing: "0.18em" }}
            >
              On the Ballot
            </p>
            <ul className="flex flex-col">
              {CATEGORIES.map((c, i) => (
                <li
                  key={c}
                  className="flex items-baseline gap-4 py-3.5 border-t border-white/15 dark:border-ink/15 first:border-t-0 first:pt-0"
                >
                  <span className="font-sans text-[11px] tabular-nums text-white/40 dark:text-ink/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-lg md:text-xl">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
