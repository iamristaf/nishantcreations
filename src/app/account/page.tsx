import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpenCheck, Compass, Headphones, UserRound } from "lucide-react";
import { AccountHeader } from "@/components/auth/AccountHeader";
import { getUserSession } from "@/lib/auth/session";

export const metadata = { title: "Your account", robots: { index: false, follow: false } };

const cards = [
  { href: "/account/profile", title: "Profile", text: "Update your name and manage how you sign in.", icon: UserRound, tone: "tone-indigo" },
  { href: "/account/requests/support", title: "Support tickets", text: "Track your requests and read replies from the studio.", icon: Headphones, tone: "tone-rose" },
  { href: "/account/requests/manuscripts", title: "Manuscripts", text: "Follow the review status of stories you’ve submitted.", icon: BookOpenCheck, tone: "tone-teal" },
  { href: "/explore", title: "Explore the studio", text: "Browse books, apps and games from Nishant Creations.", icon: Compass, tone: "tone-amber" },
] as const;

export default async function AccountPage() {
  const session = await getUserSession();
  if (!session) redirect("/login");

  return (
    <div className="studio-container studio-content">
      <AccountHeader user={session.user} active="overview" />
      <div className="acct-grid">
        {cards.map(({ icon: Icon, ...card }) => (
          <Link key={card.href} href={card.href} prefetch={false} className={`acct-card ${card.tone}`}>
            <span className="icon-chip"><Icon size={22} aria-hidden="true" /></span>
            <div><h3>{card.title}</h3><p>{card.text}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
