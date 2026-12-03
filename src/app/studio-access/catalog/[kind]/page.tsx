import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUp, ExternalLink, Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { coverUrl } from "@/components/BookCover";
import { requireStudioSession } from "@/lib/auth/session";
import { catalogMeta } from "@/lib/admin/specs";
import { isCatalogKind } from "@/lib/catalog/schemas";
import { listCatalog } from "@/lib/catalog/store";
import { initials, toneFor } from "@/lib/initials";
import { moveCatalogAction } from "../actions";

export const metadata = { title: "Catalogue", robots: { index: false, follow: false } };

type Row = { id: string; title: string; meta: string; image?: string };

export default async function CatalogList({ params }: { params: Promise<{ kind: string }> }) {
  const session = await requireStudioSession();
  const { kind } = await params;
  if (!isCatalogKind(kind)) notFound();
  const meta = catalogMeta[kind];

  let rows: Row[];
  if (kind === "books") rows = (await listCatalog("books")).map(({ id, value: b }) => ({ id, title: b.title, meta: `${b.author} · ${b.genre} · ${b.publishedYear}`, image: b.coverImage }));
  else if (kind === "offerings" || kind === "products") rows = (await listCatalog(kind)).map(({ id, value: o }) => ({ id, title: o.title, meta: `${o.group} · ${o.path}` }));
  else if (kind === "events") rows = (await listCatalog("events")).map(({ id, value: e }) => ({ id, title: e.title, meta: `${e.type === "live" ? "Live event" : "Online"} · ${e.status} · ${new Date(e.date).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}` }));
  else if (kind === "team") rows = (await listCatalog("team")).map(({ id, value: t }) => ({ id, title: t.name, meta: t.role, image: t.profileImage }));
  else rows = (await listCatalog("partners")).map(({ id, value: p }) => ({ id, title: p.name, meta: p.url, image: p.logo }));

  return (
    <AdminShell active={kind} email={session.user.email} title={meta.title} description={meta.blurb}
      actions={<Link href={`/studio-access/catalog/${kind}/new`} className="btn-primary" prefetch={false}><Plus size={16} aria-hidden="true" /> Add {meta.singular}</Link>}>
      {rows.length === 0 ? (
        <p className="admin-empty">Nothing here yet. Add your first {meta.singular}.</p>
      ) : (
        <ul className="admin-card !p-2 sm:!p-3">
          {rows.map((row, index) => (
            <li key={row.id} className="admin-row">
              {row.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coverUrl(row.image)} alt="" className="catalog-thumb" />
              ) : <span className={`avatar ${toneFor(row.title)}`} aria-hidden="true">{initials(row.title)}</span>}
              <Link href={`/studio-access/catalog/${kind}/${row.id}`} prefetch={false} className="grow-text">
                <strong>{row.title}</strong><span>{row.meta}</span>
              </Link>
              <div className="catalog-actions">
                <form action={moveCatalogAction}>
                  <input type="hidden" name="kind" value={kind} /><input type="hidden" name="id" value={row.id} />
                  <button name="direction" value="up" className="fb-icon" aria-label={`Move ${row.title} up`} disabled={index === 0}><ArrowUp size={16} /></button>
                  <button name="direction" value="down" className="fb-icon" aria-label={`Move ${row.title} down`} disabled={index === rows.length - 1}><ArrowDown size={16} /></button>
                </form>
                <a href={meta.publicPath(row.id)} target="_blank" rel="noreferrer" className="fb-icon" aria-label={`View ${row.title} on the website`}><ExternalLink size={16} /></a>
                <Link href={`/studio-access/catalog/${kind}/${row.id}`} prefetch={false} className="btn-secondary !min-h-9 !px-3 !py-1.5">Edit</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
