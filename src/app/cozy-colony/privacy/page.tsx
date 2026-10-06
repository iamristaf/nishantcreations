import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cozy Colony Privacy Policy",
  description:
    "Privacy policy for Cozy Colony, an offline cozy colony-builder game by Nishant Creations. The game collects no personal information.",
};

const sections = [
  {
    title: "1. Information we collect",
    content: `We do not collect, store on our servers, or share any personal information. The game has no accounts, no sign-in, and no in-app purchases. It does not show ads, and it has no analytics or tracking tools.`,
  },
  {
    title: "2. Information stored on your device",
    content: `Your colonies, progress, and settings (such as music volume) are saved only on your own device, inside the game's local storage. This data never leaves your device and we cannot see it. If you uninstall the game or clear its data, this saved progress is deleted.`,
  },
  {
    title: "3. Internet and permissions",
    content: `The Android version of the game does not request internet access or any special permissions, such as location, camera, microphone, contacts, or storage. It works fully offline.`,
  },
  {
    title: "4. Third-party services",
    content: `The game does not include any third-party advertising, analytics, or tracking services. If you play the game on YouTube Playables, YouTube's own privacy policy and Google's Privacy Policy apply to your use of that platform. We do not control or receive any data from it.`,
  },
  {
    title: "5. Children's privacy",
    content: `The game does not knowingly collect personal information from anyone, including children. Because we collect no data, there is none to share or delete.`,
  },
  {
    title: "6. Data sharing and sale",
    content: `We do not sell, rent, or share any user data, because we do not collect any.`,
  },
  {
    title: "7. Your choices",
    content: `You can delete all saved game data at any time by clearing the game's storage in your device settings or by uninstalling the game.`,
  },
  {
    title: "8. Changes to this policy",
    content: `If the game's behavior changes, for example if we add ads or online features, we will update this policy and change the effective date above before the update is released.`,
  },
  {
    title: "9. Contact",
    content: `If you have questions about this policy, contact us at: nishanttcreations@gmail.com`,
  },
];

export default function CozyColonyPrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Legal</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-4">
        Privacy Policy for Cozy Colony
      </h1>
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans mb-4">
        Effective date: October 6, 2026
      </p>
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed mb-12">
        Cozy Colony (&ldquo;the game&rdquo;) is published by Nishant Creations (&ldquo;we&rdquo;, &ldquo;us&rdquo;).
        This policy explains what the game does with your information. In short: it does not collect any.
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.title} className="border-t border-rule dark:border-[#1E1E1E] pt-8">
            <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
              {section.title}
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed whitespace-pre-line">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-rule dark:border-[#1E1E1E] mt-16 pt-8 flex items-center justify-between">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">Nishant Creations</p>
        <Link
          href="/cozy-colony"
          className="text-xs font-sans text-ink-muted dark:text-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors underline underline-offset-2"
        >
          Back to Cozy Colony
        </Link>
      </div>
    </div>
  );
}
