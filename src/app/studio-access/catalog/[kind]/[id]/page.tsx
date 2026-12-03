import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { CatalogEditor } from "@/components/admin/CatalogEditor";
import { requireStudioSession } from "@/lib/auth/session";
import { catalogMeta } from "@/lib/admin/specs";
import { isCatalogKind } from "@/lib/catalog/schemas";
import { getCatalogItem } from "@/lib/catalog/store";

export const metadata = { title: "Edit item", robots: { index: false, follow: false } };

export default async function EditCatalogItem({ params }: { params: Promise<{ kind: string; id: string }> }) {
  const session = await requireStudioSession();
  const { kind, id } = await params;
  if (!isCatalogKind(kind)) notFound();
  const item = await getCatalogItem(kind, id);
  if (!item) notFound();
  const meta = catalogMeta[kind];
  const title = "title" in item ? item.title : "name" in item ? item.name : id;
  return (
    <AdminShell active={kind} email={session.user.email} title={title} description={`Edit this ${meta.singular}. Changes go live when you save.`}>
      <CatalogEditor kind={kind} originalId={id} singular={meta.singular} initial={item as Record<string, unknown>} />
    </AdminShell>
  );
}
