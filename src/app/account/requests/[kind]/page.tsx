import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getUserSession } from "@/lib/auth/session";
import { isRequestKind } from "@/lib/requests/model";
import { AccountHeader } from "@/components/auth/AccountHeader";
import { RequestList } from "@/components/requests/RequestList";

export const metadata = { title: "Your requests", robots: { index: false, follow: false } };

export default async function AccountRequests({ params, searchParams }: {
  params: Promise<{ kind: string }>;
  searchParams: Promise<{ after?: string }>;
}) {
  const { kind } = await params;
  if (!isRequestKind(kind)) notFound();
  const path = `/account/requests/${kind}`;
  const session = await getUserSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(path)}`);
  const { after } = await searchParams;

  return (
    <div className="studio-container studio-content">
      <AccountHeader user={session.user} active={kind} />
      <RequestList kind={kind} base={path} cursor={after} owner={session.user.id} />
      <Link className="btn-primary mt-6" href={kind === "support" ? "/contact#support" : "/submissions"}>
        {kind === "support" ? "Open a support ticket" : "Read submission guidelines"}
      </Link>
    </div>
  );
}
