import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Nishant Creations, the story submission portal, and the Browser Memory extension.",
};

const publishingSections = [
  {
    title: "Information We Collect",
    content: `When you submit a story through our Author Submission Portal, we collect the personal information you provide, which may include:\n\n— Your name, pen name, and contact details (email, phone, WhatsApp)\n— Your location (country, state, city)\n— Your age\n— Information about your writing background and experience\n— Story and manuscript information\n— Rights and ownership declarations\n\nWe do not collect payment information or create user accounts.`,
  },
  {
    title: "How We Use Your Information",
    content: `The information you provide is used solely for:\n\n— Reviewing your story submission for publishing consideration.\n— Contacting you if your submission is shortlisted.\n— Maintaining records of submissions received.\n\nWe do not use your information for marketing purposes, and we do not sell, trade, or transfer your information to third parties without your consent, except where required by law.`,
  },
  {
    title: "Email Communications",
    content: `Submission data is transmitted to our team via EmailJS, a third-party email delivery service. Your submission data is transmitted securely and is not stored on EmailJS servers beyond the duration of transmission. We may contact you at the email address provided in your submission if your story is shortlisted.`,
  },
  {
    title: "Data Retention",
    content: `We retain submission data for a period of 12 months following the submission date. After this period, submission records may be deleted or anonymised. You may request deletion of your data at any time by contacting us at nishanttcreations@gmail.com.`,
  },
  {
    title: "Cookies",
    content: `Our Website uses only essential technical cookies and local storage necessary for the Website to function, including your theme preference (light or dark mode). We do not use tracking cookies, advertising cookies, or third-party analytics services.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to:\n\n— Access the personal information we hold about you.\n— Request correction of inaccurate information.\n— Request deletion of your information.\n— Withdraw any consent you have previously given.\n\nTo exercise any of these rights, please contact us at nishanttcreations@gmail.com.`,
  },
  {
    title: "Contact",
    content: `For any questions about this section of the Privacy Policy or how we handle your personal information, please contact us at nishanttcreations@gmail.com or visit iamristaf.in.`,
  },
];

const browserMemorySections = [
  {
    title: "Overview",
    content: `Browser Memory is a browser extension that helps you remember what you were doing online — a searchable timeline of pages and PDFs you've visited, where you left off reading, and what you were researching. It is built around one rule: your browsing activity stays on your device. This section explains exactly what that means in practice.`,
  },
  {
    title: "What Browser Memory Stores",
    content: `When you browse with Browser Memory installed, it records the following directly into your browser's local storage (IndexedDB) — never on a remote server:\n\n— Page URL, title, domain, and favicon\n— Timestamps of when a page was first and last opened\n— Time spent actively on a page (paused automatically when your browser is unfocused or your system is idle)\n— Scroll position and an estimated reading-progress percentage\n— For PDFs (online or local files), the current page number and total page count\n\nIf you upgrade to Browser Memory Pro, you may additionally choose to add:\n\n— Custom names, notes, and tags on individual activities\n— Project and Collection groupings you create yourself\n— Named snapshots of your currently open tabs, for later restoration\n\nAll of the above is stored exclusively in your browser's local storage. None of it is transmitted to us, to any analytics service, or to any third party, at any time.`,
  },
  {
    title: "The One Network Request Browser Memory Makes",
    content: `The only time Browser Memory's extension contacts a server is when you activate or periodically revalidate a Pro license. In that request, we send:\n\n— The license key you entered\n— A randomly generated device identifier (not derived from any personal or hardware-identifying information)\n\nWe do not send your browsing history, page titles, URLs, notes, tags, projects, or any other locally stored activity data as part of this or any other request. This is enforced architecturally: the code responsible for license activation has no access to the code or data responsible for activity tracking.`,
  },
  {
    title: "What We Do Not Collect",
    content: `Browser Memory does not collect, and has no mechanism to collect:\n\n— Your name, email address, or other personally identifying information (unless you separately choose to provide an email when purchasing a Pro license on our website — see below)\n— Health information\n— Financial or payment information\n— Passwords, credentials, or authentication data belonging to you or any site you visit\n— Personal communications (emails, messages, chats)\n— Your physical location, IP-based or otherwise\n— The actual content of pages you visit (text, images, video) — we store metadata like the title and URL, not the page's content`,
  },
  {
    title: "Purchasing Browser Memory Pro",
    content: `Browser Memory Pro is a one-time, lifetime purchase. Payment is processed by Razorpay through a page on iamristaf.in, separate from the extension itself. During checkout:\n\n— You may optionally provide an email address, used only for our own purchase records and to help you recover your license key if needed. This is not required to activate or use Pro.\n— Payment details (card numbers, UPI IDs, etc.) are handled entirely by Razorpay and are never seen or stored by us. See Razorpay's privacy policy for how they handle payment data.\n— We store the license key, purchase date, and activation count associated with your license, so we can validate it when your extension checks in. This record contains no browsing data of any kind.`,
  },
  {
    title: "Data Retention and Deletion",
    content: `— You control how long Browser Memory keeps your activity history via the "Maximum activities stored" and auto-cleanup settings inside the extension.\n— Uninstalling the extension deletes all locally stored activity data, settings, projects, collections, and snapshots — this data does not exist anywhere else for us to retain.\n— If you purchased Pro, your license record (key, purchase date, activation count, and optional email) is retained on our servers so the license remains valid if you reinstall the extension. You may request deletion of this record at any time by contacting us at support@nlang.in.`,
  },
  {
    title: "Data Sharing",
    content: `We do not sell, rent, or share your data with third parties for advertising, marketing, or any other purpose. The only third-party services involved at all are Razorpay, solely for processing Pro purchase payments, and Supabase, our database provider, which stores license records (key, purchase date, activation count, optional email) — never browsing activity.`,
  },
  {
    title: "Children's Privacy",
    content: `Browser Memory is not directed at children and we do not knowingly collect data from anyone under the age of 13 (or the relevant minimum age in your jurisdiction).`,
  },
  {
    title: "Contact",
    content: `Questions about this section of the Privacy Policy or your Browser Memory data: support@nlang.in\nPublisher: iamristaf, https://iamristaf.in`,
  },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Legal</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-4">
        Privacy Policy
      </h1>
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans mb-8">
        Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>

      {/* Jump links */}
      <div className="flex flex-wrap gap-3 mb-12">
        <a
          href="#publishing"
          className="text-xs font-sans px-4 py-2 border border-rule dark:border-[#2A2A2A] text-ink-muted dark:text-[#6B7280] hover:border-ink dark:hover:border-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
        >
          Nishant Creations & Publishing
        </a>
        <a
          href="#browser-memory"
          className="text-xs font-sans px-4 py-2 border border-rule dark:border-[#2A2A2A] text-ink-muted dark:text-[#6B7280] hover:border-ink dark:hover:border-[#6B7280] hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
        >
          Browser Memory Extension
        </a>
      </div>

      {/* ── Publishing & Submission Portal Policy ── */}
      <div id="publishing" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-2">
          <span className="editorial-label">Part One</span>
        </div>
        <h2 className="font-serif text-2xl md:text-3xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-10">
          Nishant Creations & the Submission Portal
        </h2>

        <div className="space-y-10">
          {publishingSections.map((section, i) => (
            <div key={i} className="border-t border-rule dark:border-[#1E1E1E] pt-8">
              <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
                {section.title}
              </h3>
              <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Section divider ── */}
      <div className="my-16 flex items-center gap-4">
        <div className="flex-1 h-px bg-rule dark:bg-[#1E1E1E]" />
        <span className="text-xs font-sans text-ink-light dark:text-[#4B5563] tracking-widest uppercase" style={{ letterSpacing: "0.12em" }}>
          Separate Policy
        </span>
        <div className="flex-1 h-px bg-rule dark:bg-[#1E1E1E]" />
      </div>

      {/* ── Browser Memory Policy ── */}
      <div id="browser-memory" className="scroll-mt-24">
        <div className="flex items-center gap-3 mb-2">
          <span className="editorial-label">Part Two</span>
        </div>
        <h2 className="font-serif text-2xl md:text-3xl text-ink dark:text-[#E8E6E1] font-medium leading-tight mb-2">
          Browser Memory Extension
        </h2>
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans mb-10">
          Effective date: June 20, 2026 · Publisher: iamristaf (Nishant Creations)
        </p>

        <div className="space-y-10">
          {browserMemorySections.map((section, i) => (
            <div key={i} className="border-t border-rule dark:border-[#1E1E1E] pt-8">
              <h3 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
                {section.title}
              </h3>
              <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>

    

      {/* ── Footer note ── */}
      <div className="border-t border-rule dark:border-[#1E1E1E] mt-16 pt-8">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans leading-relaxed">
          This page contains two separate privacy policies covering different products: Nishant Creations'
          publishing and submission services, and the Browser Memory browser extension. Each section applies
          only to its respective product.
        </p>
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans mt-4">
          Nishant Creations · nishanttcreations@gmail.com · Browser Memory · support@nlang.in ·{" "}
          <a
            href="https://iamristaf.in"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-ink dark:hover:text-[#E8E6E1] transition-colors"
          >
            iamristaf.in
          </a>
        </p>
      </div>
    </div>
  );
}