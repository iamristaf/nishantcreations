import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IAMRISTAF Privacy Policy",
  description:
    "Privacy policy for the IAMRISTAF app by Nishant Creations. No account, no ads, no analytics or tracking.",
};

type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "sub"; title: string };

type Section = { title: string; blocks: Block[] };

const CONTACT = "nishanttcreations@gmail.com";

const summary: string[] = [
  "You do not need an account to use the app. Visitors cannot sign up or sign in.",
  "We do not use advertising, analytics, tracking or crash-reporting SDKs.",
  "The app does not ask for notification, location, contacts, camera, microphone, SMS, phone or storage permissions. It only asks Android for network access.",
  "We do not sell your data and we do not use it for advertising or profiling.",
  "Favourites, theme and recent searches stay on your device.",
];

const sections: Section[] = [
  {
    title: "Information we process",
    blocks: [
      { type: "sub", title: "When you open the app" },
      {
        type: "list",
        items: [
          "Content (projects, updates, events and polls) is loaded from Google Firebase (Cloud Firestore). Google receives the technical data needed to serve each request, such as your IP address, device and network information, and request timing.",
          "Firebase App Check may send a device-integrity attestation (through Google Play Integrity on Android) so that only the genuine app can write to the database. It is used to prevent abuse and fraud, not to track you.",
          "Images, audio and video are delivered by Cloudinary. Cloudinary receives your IP address and request details when media is loaded.",
        ],
      },
      { type: "sub", title: "When you interact" },
      {
        type: "list",
        items: [
          "Views and reactions: the app may increase anonymous counters, such as a view count or a reaction count. No account, name or device identifier is attached to them.",
          "Poll votes: your vote increases an anonymous counter. Your device remembers locally that it has voted so it can show your choice and avoid repeat votes. This memory is not sent to us.",
          "Suggestions: if you choose to send a suggestion, we store the text you wrote, the topic you picked, the time it was sent and the fact that you accepted the Terms of Use. We do not store your name, email, account or device identifier with it. Suggestions are private to the creator and are never shown to other visitors. Please do not include personal information in a suggestion.",
        ],
      },
      { type: "sub", title: "Stored on your device only" },
      {
        type: "list",
        items: [
          "Saved items, theme preference, hidden feed categories, recent searches, and which polls or reactions you have used.",
          "This information is not sent to us. You can clear it in Settings or by clearing the app's data in Android settings.",
        ],
      },
      { type: "sub", title: "Links you open" },
      {
        type: "p",
        text: "When you open a link to another service (for example a streaming or social platform), that service processes your data under its own privacy policy.",
      },
      { type: "sub", title: "Creator Studio" },
      {
        type: "p",
        text: "A separate private area exists for the app's creator. It uses Firebase Authentication (email and password) and is available to a single authorised account. Visitors cannot use it and no visitor data is needed for it.",
      },
      { type: "sub", title: "Distribution platforms" },
      {
        type: "p",
        text: "If you installed the app from Google Play, Google may give us aggregated, anonymous statistics such as installs and crash rates through the Play Console. We do not receive information that identifies you.",
      },
    ],
  },
  {
    title: "Why we process data",
    blocks: [
      {
        type: "list",
        items: [
          "To deliver the content you asked to see.",
          "To keep the service and its database secure and to prevent abuse.",
          "To receive the suggestions you choose to send.",
        ],
      },
      {
        type: "p",
        text: "Where the law of your country requires a legal basis, we rely on our legitimate interest in running and securing the app, and on your consent when you send a suggestion.",
      },
    ],
  },
  {
    title: "Who receives data",
    blocks: [
      {
        type: "list",
        items: [
          "Google (Firebase Authentication for the creator, Cloud Firestore, App Check, Google Play Integrity and Google Play services).",
          "Cloudinary (media hosting and delivery).",
        ],
      },
      {
        type: "p",
        text: "These providers act as processors for us and process data under their own terms and privacy policies. They may process data on servers outside India or outside your country. We do not share data with anyone else except where we are required to by law.",
      },
    ],
  },
  {
    title: "Retention and deletion",
    blocks: [
      {
        type: "list",
        items: [
          "Anonymous counters are kept for as long as the related content exists.",
          "Suggestions are kept until the creator deletes them, and are reviewed at least every 12 months.",
          `Because suggestions are not linked to an account, we cannot identify yours later. If you need a suggestion removed, email ${CONTACT} with its exact text and approximate date and we will delete it.`,
          "Technical logs held by Google and Cloudinary are kept according to their own retention policies.",
        ],
      },
    ],
  },
  {
    title: "Your rights",
    blocks: [
      {
        type: "p",
        text: `Depending on where you live, you may have the right to access, correct, erase or restrict the use of your personal data, to withdraw consent and to complain to a data protection authority. Because the app does not collect data that identifies you, we can usually only act on a suggestion if you tell us what you wrote. Contact ${CONTACT} to exercise any right or to raise a concern.`,
      },
    ],
  },
  {
    title: "Security",
    blocks: [
      {
        type: "p",
        text: "Data is transferred over HTTPS. Access to the database is restricted by Firebase Security Rules: visitors can read only published content and perform narrowly defined anonymous actions. The Creator Studio requires sign-in and is limited to an authorised account. On Android the app asks the system to block screenshots and screen recording as an extra privacy measure. This cannot stop every method of capture. No system is perfectly secure, and we cannot guarantee absolute security.",
      },
    ],
  },
  {
    title: "Children",
    blocks: [
      {
        type: "p",
        text: "The app is intended for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has sent personal information in a suggestion, contact us and we will delete it.",
      },
    ],
  },
  {
    title: "Changes",
    blocks: [
      {
        type: "p",
        text: "We will update this policy when the app's data practices change and will change the date at the top. Material changes will be shown in the app.",
      },
    ],
  },
  {
    title: "Contact",
    blocks: [
      {
        type: "p",
        text: `Nishant Creations, Haryana, India.\nEmail: ${CONTACT}`,
      },
    ],
  },
];

const bodyText =
  "text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed";

function renderBlock(block: Block, i: number) {
  if (block.type === "sub") {
    return (
      <h3
        key={i}
        className="font-serif text-base text-ink dark:text-[#E8E6E1] font-medium mt-6 mb-2"
      >
        {block.title}
      </h3>
    );
  }
  if (block.type === "list") {
    return (
      <ul key={i} className={`${bodyText} list-disc pl-5 space-y-2 mb-3`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className={`${bodyText} whitespace-pre-line mb-3`}>
      {block.text}
    </p>
  );
}

export default function IamristafPrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Legal</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-4">
        Privacy Policy for IAMRISTAF
      </h1>
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans mb-4">
        Effective and last updated: 26 October 2026
      </p>
      <p className={`${bodyText} mb-4`}>
        IAMRISTAF (the &ldquo;app&rdquo;) is published by Nishant Creations, an independent
        publishing and software initiative operated by Nishant (known as
        &ldquo;iamristaf&rdquo;), Haryana, India. In this policy &ldquo;we&rdquo;,
        &ldquo;us&rdquo; and &ldquo;our&rdquo; mean Nishant Creations.
      </p>
      <p className={`${bodyText} mb-12`}>
        Privacy contact and grievance contact:{" "}
        <a
          href={`mailto:${CONTACT}`}
          className="underline underline-offset-2 hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
        >
          {CONTACT}
        </a>
        . We aim to reply within 7 days and to resolve requests within 30 days.
      </p>

      <div className="border-t border-rule dark:border-[#1E1E1E] pt-8 mb-10">
        <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
          Summary
        </h2>
        <ul className={`${bodyText} list-disc pl-5 space-y-2`}>
          {summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-10">
        {sections.map((section) => (
          <div
            key={section.title}
            className="border-t border-rule dark:border-[#1E1E1E] pt-8"
          >
            <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
              {section.title}
            </h2>
            {section.blocks.map(renderBlock)}
          </div>
        ))}
      </div>

      <div className="border-t border-rule dark:border-[#1E1E1E] mt-16 pt-8">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">
          Nishant Creations
        </p>
      </div>
    </div>
  );
}
