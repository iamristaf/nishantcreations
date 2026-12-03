import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { CatalogEditor } from "@/components/admin/CatalogEditor";
import { requireStudioSession } from "@/lib/auth/session";
import { catalogMeta } from "@/lib/admin/specs";
import { isCatalogKind } from "@/lib/catalog/schemas";

export const metadata = { title: "Add item", robots: { index: false, follow: false } };

export default async function NewCatalogItem({ params }: { params: Promise<{ kind: string }> }) {
  const session = await requireStudioSession();
  const { kind } = await params;
  if (!isCatalogKind(kind)) notFound();
  const meta = catalogMeta[kind];
  return (
    <AdminShell active={kind} email={session.user.email} title={`Add ${meta.singular}`} description={`Fill in the details. It appears on the website as soon as you save.`}>
      <CatalogEditor kind={kind} originalId={null} singular={meta.singular} />
    </AdminShell>
  );
}
