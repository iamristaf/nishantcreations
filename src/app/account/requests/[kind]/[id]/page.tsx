import { notFound, redirect } from "next/navigation";
import { getUserSession } from "@/lib/auth/session";
import { isRequestKind } from "@/lib/requests/model";
import { findRequest } from "@/lib/requests/store";
import { RequestDetail } from "@/components/requests/RequestDetail";

export const metadata = { title: "Your request", robots: { index: false, follow: false } };

export default async function AccountRequest({ params, searchParams }: {
  params: Promise<{ kind: string; id: string }>;
  searchParams: Promise<{ received?: string }>;
}) {
  const { kind, id } = await params;
  if (!isRequestKind(kind) || !/^[a-f0-9]{24}$/.test(id)) notFound();
  const session = await getUserSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(`/account/requests/${kind}/${id}`)}`);
  const [item, { received }] = await Promise.all([findRequest(kind, id, session.user.id), searchParams]);
  if (!item) notFound();
  return <RequestDetail item={item} studio={false} received={received === "1"} />;
}
