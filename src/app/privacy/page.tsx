import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Nishant Creations and the story submission portal.",
};

const sections = [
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
    content: `For any questions about this Privacy Policy or how we handle your personal information, please contact us at nishanttcreations@gmail.com or visit iamristaf.in.`,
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
      <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans mb-12">
        Last updated: {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>

      <div className="space-y-10">
        {sections.map((section, i) => (
          <div key={i} className="border-t border-rule dark:border-[#1E1E1E] pt-8">
            <h2 className="font-serif text-xl text-ink dark:text-[#E8E6E1] font-medium mb-4">
              {section.title}
            </h2>
            <p className="text-sm text-ink-muted dark:text-[#6B7280] font-sans leading-relaxed whitespace-pre-line">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-rule dark:border-[#1E1E1E] mt-12 pt-8">
        <p className="text-xs text-ink-light dark:text-[#4B5563] font-sans">
          Nishant Creations · nishanttcreations@gmail.com ·{" "}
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