// app/browser-memory/pro/page.tsx
import { PurchaseFlow } from "./PurchaseFlow";
import { PRO_PRICE_INR } from "@/lib/pricing";

export const metadata = {
  title: "Browser Memory Pro — Nishant Creations",
  description: "Unlock unlimited history, projects, collections, tags, and analytics in Browser Memory.",
};

const FEATURES = [
  "Unlimited history (free tier keeps 30 days / 5,000 activities)",
  "Rename activities into something you'll actually recognize later",
  "Notes & tags on any activity",
  "Pin important activities so they're never auto-cleaned",
  "Collections — folders like Research, Development, Writing",
  "Projects — group everything from one research thread",
  "Session restore & activity snapshots",
  "Advanced filters and full analytics breakdown",
  "Export to CSV, JSON, or Markdown",
];

export default function BrowserMemoryProPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 flex flex-col gap-8">
      <header>
        <span className="inline-block text-xs font-medium uppercase tracking-wide border border-[#2E5C4A]/30 text-[#2E5C4A] rounded-full px-3 py-1">
          Lifetime · no subscription
        </span>
        <h1 className="text-3xl font-bold mt-3">Browser Memory Pro</h1>
        <p className="text-gray-500 mt-1">
          One-time payment. Your browsing activity stays on your device either way — Pro only changes what you can
          do with the data already living there.
        </p>
      </header>

      <ul className="flex flex-col gap-2">
        {FEATURES.map((f) => (
          <li key={f} className="flex gap-2 text-sm">
            <span className="text-[#B5562C]">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="border rounded-lg p-6">
        <PurchaseFlow priceInr={PRO_PRICE_INR} />
      </div>

      <p className="text-sm text-gray-400">
        Already have a key? Open Browser Memory → Settings → Upgrade to Pro, and activate it there directly — no
        need to come back here.
      </p>
    </main>
  );
}
