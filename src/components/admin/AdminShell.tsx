import Image from "next/image";
import Link from "next/link";
import {
  BookOpenCheck, BookText, CalendarDays, ExternalLink, Handshake, Headphones, LayoutDashboard, Package, Rocket, Settings, UserRound, Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { SignOutButton } from "@/components/auth/AccountControls";
import { NotificationBell } from "@/components/NotificationBell";
import { AdminThemeToggle } from "./AdminThemeToggle";

type NavItem = { href: string; label: string; icon: typeof Users; id: string };
const groups: { label: string | null; items: NavItem[] }[] = [
  { label: null, items: [{ href: "/studio-access", label: "Dashboard", icon: LayoutDashboard, id: "dashboard" }] },
  { label: "Inbox", items: [
    { href: "/studio-access/inbox/support", label: "Support tickets", icon: Headphones, id: "support" },
    { href: "/studio-access/inbox/manuscripts", label: "Manuscripts", icon: BookOpenCheck, id: "manuscripts" },
  ] },
  { label: "Catalogue", items: [
    { href: "/studio-access/catalog/books", label: "Books", icon: BookText, id: "books" },
    { href: "/studio-access/catalog/events", label: "Events", icon: CalendarDays, id: "events" },
    { href: "/studio-access/catalog/offerings", label: "Projects & apps", icon: Rocket, id: "offerings" },
    { href: "/studio-access/catalog/products", label: "Product pages", icon: Package, id: "products" },
    { href: "/studio-access/catalog/team", label: "Team", icon: UserRound, id: "team" },
    { href: "/studio-access/catalog/partners", label: "Partners", icon: Handshake, id: "partners" },
  ] },
  { label: "Website", items: [
    { href: "/studio-access/settings", label: "Site settings", icon: Settings, id: "settings" },
    { href: "/studio-access/users", label: "Users", icon: Users, id: "users" },
  ] },
];

export type AdminSection = "dashboard" | "support" | "manuscripts" | "books" | "events" | "offerings" | "products" | "team" | "partners" | "settings" | "users";

export function AdminShell({ active, title, description, email, actions, children }: {
  active: AdminSection;
  title: string;
  description?: string;
  email: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const all = groups.flatMap((g) => g.items);
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image src="/logo.png" width={36} height={36} alt="" className="rounded-lg" />
          <div><p>Nishant Creations</p><span>Admin panel</span></div>
        </div>
        <nav aria-label="Admin sections">
          {groups.map((group) => (
            <div key={group.label ?? "main"} className="admin-nav-group">
              {group.label && <p className="admin-nav-label">{group.label}</p>}
              {group.items.map(({ href, label, icon: Icon, id }) => (
                <Link key={id} href={href} prefetch={false} aria-current={id === active ? "page" : undefined}>
                  <Icon size={18} aria-hidden="true" /> {label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <Link href="/" className="admin-exit"><ExternalLink size={16} aria-hidden="true" /> View website</Link>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <p>Signed in as <strong>{email}</strong></p>
          <div className="flex items-center gap-2"><NotificationBell audience="admin" /><AdminThemeToggle /><SignOutButton studio /></div>
        </header>
        <div className="admin-content">
          <nav className="admin-mobile-nav" aria-label="Admin sections">
            {all.map(({ href, label, id }) => (
              <Link key={id} href={href} prefetch={false} className="btn-secondary" aria-current={id === active ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="admin-heading admin-heading-row">
            <div><h1>{title}</h1>{description && <p>{description}</p>}</div>
            {actions && <div className="shrink-0">{actions}</div>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
