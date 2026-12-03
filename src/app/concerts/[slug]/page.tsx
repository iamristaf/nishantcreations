import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConcertRegistrationSection } from "@/components/ConcertRegistrationSection";
import { TicketPurchaseForm } from "@/components/TicketPurchaseForm";
import { getRegistrations } from "@/lib/concertRegistrations";
import { getCatalog } from "@/lib/catalog/store";
import { siteMetadata } from "@/lib/site-metadata";

type Route = { params: Promise<{ slug: string }> };

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const longDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }) + " IST";

async function getEvent(params: Route["params"]) {
  const { slug } = await params;
  const event = (await getCatalog("events")).find((e) => e.slug === slug);
  if (!event) notFound();
  return event;
}

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const event = await getEvent(params);
  return siteMetadata(event.title, event.description, `/concerts/${event.slug}`);
}

export default async function EventPage({ params }: Route) {
  const event = await getEvent(params);
  const live = event.type === "live";
  const ended = event.status === "ended";
  const statusLabel = event.status === "live" ? "Live now" : ended ? "Ended" : "Upcoming";
  const cheapest = event.tiers.length ? Math.min(...event.tiers.map((t) => t.price)) : null;
  const waiting = event.tiers.filter((t) => Date.parse(t.availableFrom) > Date.now());
  const registrations = !live && event.requiresRegistration ? await getRegistrations(event.slug) : [];

  const tiles = live
    ? [
        { label: "Date", value: shortDate(event.date) },
        { label: "Time", value: time(event.date) },
        { label: "Venue", value: event.venue ?? "" },
        { label: "City", value: event.city ?? "" },
        ...(cheapest !== null ? [{ label: "Tickets from", value: inr(cheapest) }] : []),
      ]
    : [
        { label: "Date", value: longDate(event.date) },
        { label: "Time", value: time(event.date) },
        { label: "Platform", value: event.platformLabel || "Online" },
        { label: "Entry", value: event.price ? inr(event.price) : "Free" },
      ];

  const steps = live
    ? [
        { title: "Choose ticket", desc: "Select the ticket type that suits you." },
        { title: "Pay securely", desc: "One-time payment via Razorpay — UPI, cards and net banking are accepted." },
        { title: "Get e-ticket", desc: "Your ticket with a QR code is shown instantly. Download or screenshot it." },
        { title: "Enter at venue", desc: `Show your QR${event.venue ? ` at ${event.venue}` : ""} on ${shortDate(event.date)}. It is scanned once for entry.` },
      ]
    : [
        { title: "Register", desc: "Submit your email below. Use the same email as your account on the streaming platform." },
        { title: "Get access", desc: "Your email is added to the stream’s access list." },
        { title: "Join live", desc: `On ${shortDate(event.date)} at ${time(event.date)}, join the stream${event.platformLabel ? ` on ${event.platformLabel}` : ""}.` },
      ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/concerts" className="inline-flex items-center gap-2 text-xs font-sans text-ink-muted dark:text-night-muted hover:text-ink dark:hover:text-night-text transition-colors mb-10">
        <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        All Events
      </Link>

      <div className="page-banner">
        <div className="flex items-center gap-3 mb-4">
          <span className="eyebrow">{live ? "In-Person Event" : "Online Streaming"}</span>
          <span className="text-rule dark:text-night-rule">·</span>
          <span className="request-status" data-status={ended ? "declined" : event.status === "live" ? "open" : "resolved"}>{statusLabel}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-ink dark:text-night-text leading-tight mb-2">{event.title}</h1>
        {event.subtitle && <p className="font-sans text-xl text-ink-muted dark:text-night-muted font-normal italic mb-5">{event.subtitle}</p>}
        <p className="text-base text-ink-muted dark:text-night-muted font-sans leading-relaxed max-w-2xl mb-8">{event.longDescription || event.description}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {tiles.map((item) => (
            <div key={item.label} className="rounded-2xl border border-rule dark:border-night-rule bg-white dark:bg-night-surface p-4">
              <p className="eyebrow mb-1.5">{item.label}</p>
              <p className="text-sm font-sans text-ink dark:text-night-text font-medium leading-snug">{item.value}</p>
            </div>
          ))}
        </div>
        {!live && event.platformUrl && !ended && (
          <a href={event.platformUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Open the stream</a>
        )}
      </div>

      {ended && (
        <div className="border border-rule dark:border-night-rule px-6 py-5 mb-14 rounded-xl">
          <p className="text-sm font-sans text-ink-muted dark:text-night-muted">This event has ended. Check the <Link className="studio-text-link" href="/concerts">events page</Link> for what’s next.</p>
        </div>
      )}

      {!ended && live && waiting.length > 0 && (
        <div className="border border-amber-200 dark:border-[#3D2E00] bg-amber-50 dark:bg-[#1A1400] px-6 py-5 mb-14">
          <p className="text-sm font-sans text-amber-800 dark:text-amber-400 leading-relaxed">
            {waiting.map((t, i) => (
              <span key={t.id}>{i > 0 && " "}<strong className="font-medium">{t.label} tickets</strong> ({inr(t.price)}) go on sale from <strong className="font-medium">{shortDate(t.availableFrom)}</strong>.</span>
            ))}
          </p>
        </div>
      )}

      {!ended && !live && event.requiresRegistration && (
        <div className="border border-amber-200 dark:border-[#3D2E00] bg-amber-50 dark:bg-[#1A1400] px-6 py-5 mb-14">
          <p className="text-sm font-sans text-amber-800 dark:text-amber-400 leading-relaxed">
            <strong className="font-medium">Please note:</strong> The email you register with must match the account you use to join the stream. We use it to grant access.
          </p>
        </div>
      )}

      {!ended && live && (
        <div className="mb-14">
          <p className="eyebrow mb-4">Get Tickets</p>
          <TicketPurchaseForm event={event} />
        </div>
      )}

      <div className="mb-14">
        <p className="eyebrow mb-4">{live ? "How It Works" : "About This Event"}</p>
        <div className={`grid grid-cols-1 gap-3 ${steps.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
          {steps.map((item, index) => (
            <div key={item.title} className="card-bordered">
              <div className="w-7 h-7 rounded-full bg-paper-soft dark:bg-night-soft flex items-center justify-center mb-4">
                <span className="text-ink dark:text-night-text font-sans text-xs font-medium">0{index + 1}</span>
              </div>
              <p className="font-sans text-sm text-ink dark:text-night-text font-medium mb-1.5">{item.title}</p>
              <p className="text-xs text-ink-muted dark:text-night-muted font-sans leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {!ended && !live && event.requiresRegistration && (
        <>
          <div className="mb-8"><p className="eyebrow mb-4">Registration</p></div>
          <ConcertRegistrationSection concertSlug={event.slug} initialRegistrations={registrations} />
        </>
      )}
    </div>
  );
}
