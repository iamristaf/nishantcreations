import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { ContentEditor } from "@/components/auth/ContentEditor";
import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { requireStudioSession } from "@/lib/auth/session";
import { readContentDocument } from "@/lib/content/server";

export const metadata = { title: "Site settings", robots: { index: false, follow: false } };

const tabs = [
  { id: "site", label: "Site & menus", text: "The site name, logo, header menu and footer links." },
  { id: "home", label: "Homepage", text: "Everything on the home page: headline, buttons, and which sections appear." },
  { id: "pages", label: "Page text", text: "Titles and introductions for Explore, About, Events, Submissions, Contact and Browser Memory Pro." },
  { id: "legal", label: "Legal pages", text: "Privacy policies and terms. Leave a policy out to keep its built-in version." },
] as const;

export default async function AdminSettings({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const session = await requireStudioSession();
  const { tab } = await searchParams;
  const active = tabs.find((t) => t.id === tab) ?? tabs[0];

  let body;
  if (active.id === "site" || active.id === "home" || active.id === "pages") {
    const doc = await readContentDocument(active.id);
    body = <SettingsEditor key={active.id} contentKey={active.id} initial={doc.value as Record<string, unknown>} revision={doc.revision} />;
  } else {
    const legal = await readContentDocument("legal");
    body = <section className="admin-card"><ContentEditor key="legal" contentKey="legal" initial={JSON.stringify(legal.value, null, 2)} initialRevision={legal.revision}
      legalKeys={["privacy", "cozyColony", "iamristaf", "ncCalculator", "terms"]} /></section>;
  }

  return (
    <AdminShell active="settings" email={session.user.email} title="Site settings" description={active.text}>
      <nav aria-label="Settings sections" className="acct-tabs">
        {tabs.map((t) => <Link key={t.id} href={`/studio-access/settings?tab=${t.id}`} prefetch={false} aria-current={t.id === active.id ? "page" : undefined}>{t.label}</Link>)}
      </nav>
      {body}
    </AdminShell>
  );
}
