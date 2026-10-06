import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cozy Colony",
  description:
    "Cozy Colony is an endless, cozy cartoon colony-builder game by Nishant Creations. Build, manage and grow up to three colonies, fully offline.",
};

const features = [
  {
    title: "Endless colony building",
    body: "Grow your colony at your own pace with no end screen and no pressure. Every building, road and tree is yours to place.",
  },
  {
    title: "Active and idle play",
    body: "Your colony keeps growing while you are away, but there is always something to manage, upgrade and optimise when you return.",
  },
  {
    title: "Up to three colonies",
    body: "Start separate colonies, each with its own story and progress, and switch between them whenever you like.",
  },
  {
    title: "Private and offline",
    body: "No accounts, no ads and no tracking. Your progress is saved on your own device and the Android version works fully offline.",
  },
];

export default function CozyColonyPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Games</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-6xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-6">
        Cozy Colony
      </h1>
      <p className="text-base md:text-lg text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed max-w-2xl mb-6">
        An endless, cozy cartoon colony-builder. Place buildings, manage your people and watch a tiny
        world grow into something you are proud of.
      </p>
      <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans mb-16">
        Version 1.0.0 · Made by IAMRISTAF · Published by Nishant Creations
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-rule dark:bg-[#1E1E1E] border border-rule dark:border-[#1E1E1E]">
        {features.map((f) => (
          <div key={f.title} className="bg-white dark:bg-[#0A0A0A] p-8">
            <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-3">
              {f.title}
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed">
              {f.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-rule dark:border-[#1E1E1E] pt-8">
        <p className="editorial-label mb-3">Where to play</p>
        <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed max-w-xl">
          Cozy Colony is coming to YouTube Playables and Google Play. Links will appear here once the
          game is live.
        </p>
      </div>
    </div>
  );
}
