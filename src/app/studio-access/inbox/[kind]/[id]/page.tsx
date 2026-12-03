import { notFound } from "next/navigation";
import { requireStudioSession } from "@/lib/auth/session";
import { isRequestKind } from "@/lib/requests/model";
import { findRequest } from "@/lib/requests/store";
import { AdminShell } from "@/components/admin/AdminShell";
import { RequestDetail } from "@/components/requests/RequestDetail";

export const metadata = { title: "Studio request", robots: { index: false, follow: false } };

export default async function StudioRequest({ params }: { params: Promise<{ kind: string; id: string }> }) {
  const session = await requireStudioSession();
  const { kind, id } = await params;
  if (!isRequestKind(kind)) notFound();
  const item = await findRequest(kind, id);
  if (!item) notFound();
  return (
    <AdminShell active={kind} email={session.user.email} title={item.title} description="Review the request and reply.">
      <RequestDetail item={item} studio />
    </AdminShell>
  );
}
