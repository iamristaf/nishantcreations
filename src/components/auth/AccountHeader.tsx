import Link from "next/link";
import { initials, toneFor } from "@/lib/initials";

const tabs = [
  { id: "overview", href: "/account", label: "Overview" },
  { id: "profile", href: "/account/profile", label: "Profile" },
  { id: "support", href: "/account/requests/support", label: "Support tickets" },
  { id: "manuscripts", href: "/account/requests/manuscripts", label: "Manuscripts" },
] as const;

export function AccountHeader({ user, active }: { user: { name: string; email: string }; active: (typeof tabs)[number]["id"] }) {
  return (
    <>
      <header className="acct-hero">
        <span className={`avatar avatar-lg ${toneFor(user.email)}`} aria-hidden="true">{initials(user.name || user.email)}</span>
        <div className="min-w-0">
          <p className="auth-studio-name">Your account</p>
          <h1 className="break-words">{user.name || "Welcome"}</h1>
          <p className="break-all text-sm">{user.email}</p>
        </div>
      </header>
      <nav className="acct-tabs" aria-label="Account sections">
        {tabs.map((tab) => (
          <Link key={tab.id} href={tab.href} prefetch={false} aria-current={tab.id === active ? "page" : undefined}>{tab.label}</Link>
        ))}
      </nav>
    </>
  );
}
