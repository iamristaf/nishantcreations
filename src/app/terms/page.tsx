import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using Nishant Creations and the story submission portal.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    content: `By accessing or using iamristaf.in ("the Website") or submitting a story through our Author Submission Portal, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our Website or submission services.`,
  },
  {
    title: "Story Submissions",
    content: `By submitting a story through our portal, you confirm that:\n\n— You are the sole author and owner of the submitted work.\n— The work is original and does not infringe upon the intellectual property rights of any third party.\n— The work is not under any existing publishing contract with another party.\n— All information provided in the submission form is accurate and truthful.\n\nSubmission does not guarantee publication. Nishant Creations reserves the right to accept or reject any submission at its sole discretion.`,
  },
  {
    title: "Intellectual Property",
    content: `All submitted content remains the intellectual property of the original author. By submitting your work, you grant Nishant Creations a non-exclusive, royalty-free licence to read and evaluate your submission for publishing consideration. This licence does not transfer ownership of your work and does not grant us the right to publish, distribute, or otherwise use your work without a separate written agreement.`,
  },
  {
    title: "Selection Process",
    content: `Nishant Creations will review all submissions and may select up to 3 authors per selection cycle for publishing consideration. If your work is shortlisted, you will be contacted via email. If you do not receive communication within 20 days of submission, your submission was not selected in the current cycle. Nishant Creations is not obligated to provide feedback on unsuccessful submissions.`,
  },
  {
    title: "Limitation of Liability",
    content: `Nishant Creations is not liable for any loss, damage, or inconvenience arising from the use of our Website or submission portal. We do not guarantee the security of data transmitted over the internet and are not responsible for any breach of security or data loss beyond our reasonable control.`,
  },
  {
    title: "Changes to Terms",
    content: `Nishant Creations reserves the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the Website. Your continued use of the Website constitutes acceptance of the revised terms.`,
  },
  {
    title: "Contact",
    content: `For any questions regarding these Terms and Conditions, please contact us at nishanttcreations@gmail.com or visit iamristaf.in.`,
  },
];

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <p className="editorial-label mb-4">Legal</p>
      <div className="section-rule mb-6" />
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-ink dark:text-[#E8E6E1] leading-tight mb-4">
        Terms & Conditions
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