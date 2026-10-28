import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NC Calculator Privacy Policy",
  description:
    "Privacy policy for NC Calculator, an offline-first calculator app by Nishant Creations. Your calculations stay on your device.",
};

type Item = string | { label: string; text: string };

type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: Item[] };

type Section = { title: string; blocks: Block[] };

const CONTACT = "nishanttcreations@gmail.com";

const sections: Section[] = [
  {
    title: "1. Summary",
    blocks: [
      {
        type: "list",
        items: [
          "No account or sign-up is needed.",
          "We do not collect, sell or share your personal data.",
          "We do not use advertising or analytics SDKs, and we do not track you.",
          "Your history, chats and settings are stored only on your device.",
        ],
      },
    ],
  },
  {
    title: "2. Information stored on your device",
    blocks: [
      { type: "p", text: "The app saves the following locally, in the app's private storage:" },
      {
        type: "list",
        items: [
          "Calculation history and saved results",
          "Chats in the Ask section, including the questions you type and the answers or tools shown",
          "Your settings, such as theme, angle unit, decimal places and number grouping",
          "Memory values and recent tools",
        ],
      },
      {
        type: "p",
        text: "This data never leaves your device unless you choose to share it (see section 5). Clearing history or chats in the app deletes it. Uninstalling the app removes all of it.",
      },
    ],
  },
  {
    title: "3. Permissions",
    blocks: [
      {
        type: "list",
        items: [
          {
            label: "Camera",
            text: "Requested only when you open the scanner and choose to scan with the camera. It is used to capture an image of a math problem or text.",
          },
          {
            label: "Photos / gallery",
            text: "Requested only when you choose to pick an existing image for the scanner.",
          },
        ],
      },
      {
        type: "p",
        text: "Text recognition in the scanner runs on your device. Images are not uploaded unless an online recognition service is enabled (see section 4). We do not access your camera or photos at any other time. You can revoke these permissions at any time in your device settings, and the rest of the app will keep working.",
      },
    ],
  },
  {
    title: "4. Optional online features",
    blocks: [
      { type: "p", text: "Most of the app works fully offline. Some features may connect to the internet:" },
      {
        type: "list",
        items: [
          {
            label: "Currency rates",
            text: "The currency converter fetches exchange rates from a rates service. The request contains the currencies requested. Like any internet request, it exposes your IP address to that server. No personal information is sent.",
          },
          {
            label: "Online text recognition (if enabled)",
            text: "If the app is configured with an online recognition service, the image you choose to scan is sent to that service to read the text.",
          },
          {
            label: "Online interpreter for unusual wording (if enabled)",
            text: "If the app is configured with an online interpreter, the text of the question you type in Ask is sent to that service when the on-device rules cannot understand it.",
          },
        ],
      },
      {
        type: "p",
        text: "Only these requests leave your device. The app contains no API keys, and no other data is transmitted. If a feature is not configured or you are offline, the app uses on-device processing only. We do not control third-party services and are not responsible for their practices, so please read their privacy policies where applicable.",
      },
    ],
  },
  {
    title: "5. Sharing",
    blocks: [
      {
        type: "p",
        text: "We do not share your data with anyone. The app only shares something when you use the share or export action, for example exporting history. In that case the content goes to the app you pick, through your device's standard share sheet.",
      },
    ],
  },
  {
    title: "6. Data retention and deletion",
    blocks: [
      {
        type: "p",
        text: "We hold no data about you, since everything is on your device. You can delete data in the app (clear history, delete chats) or by clearing the app's storage or uninstalling it.",
      },
    ],
  },
  {
    title: "7. Children's privacy",
    blocks: [
      {
        type: "p",
        text: "The app is suitable for all ages. It does not knowingly collect personal information from anyone, including children under 13 (or the equivalent age in your country).",
      },
    ],
  },
  {
    title: "8. Security",
    blocks: [
      {
        type: "p",
        text: "Your data stays inside the app's private storage on your device and is protected by your device's own security (screen lock, encryption). Online requests, where used, are made over HTTPS.",
      },
    ],
  },
  {
    title: "9. Your rights",
    blocks: [
      {
        type: "p",
        text: "Because we do not collect or hold your personal data, there is nothing for us to access, correct or delete on our side. If you have questions about privacy, contact us at the address above.",
      },
    ],
  },
  {
    title: "10. Changes to this policy",
    blocks: [
      {
        type: "p",
        text: "We may update this policy from time to time. The latest version will always be available at iamristaf.in/nccalculator/privacy, with the effective date shown at the top. Continued use of the app after a change means you accept the updated policy.",
      },
    ],
  },
  {
    title: "11. Contact",
    blocks: [
      {
        type: "p",
        text: `Nishant Creations\nEmail: ${CONTACT}\nWebsite: iamristaf.in`,
      },
    ],
  },
];

const bodyText = "text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed";

function renderBlock(block: Block, i: number) {
  if (block.type === "list") {
    return (
      <ul key={i} className={`${bodyText} list-disc pl-5 space-y-2 mb-3`}>
        {block.items.map((item) =>
          typeof item === "string" ? (
            <li key={item}>{item}</li>
          ) : (
            <li key={item.label}>
              <span className="text-ink dark:text-[#E8E6E1] font-medium">{item.label}:</span>{" "}
              {item.text}
            </li>
          )
        )}
      </ul>
    );
  }
  return (
    <p key={i} className={`${bodyText} whitespace-pre-line mb-3`}>
      {block.text}
    </p>
  );
}

export default function NCCalculatorPrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Legal</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-4">
        Privacy Policy for NC Calculator
      </h1>
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans mb-4">
        Effective date: 28 October 2026
      </p>
      <p className={`${bodyText} mb-2`}>
        Developer: Nishant Creations (&ldquo;we&rdquo;, &ldquo;us&rdquo;)
      </p>
      <p className={`${bodyText} mb-4`}>
        Contact:{" "}
        <a
          href={`mailto:${CONTACT}`}
          className="underline underline-offset-2 hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
        >
          {CONTACT}
        </a>
      </p>
      <p className={`${bodyText} mb-12`}>
        NC Calculator is an offline-first calculator app. We built it so that your
        calculations stay on your device.
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <div key={section.title} className="border-t border-rule dark:border-[#1E1E1E] pt-8">
            <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
              {section.title}
            </h2>
            {section.blocks.map(renderBlock)}
          </div>
        ))}
      </div>

      <div className="border-t border-rule dark:border-[#1E1E1E] mt-16 pt-8">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">Nishant Creations</p>
      </div>
    </div>
  );
}
