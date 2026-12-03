import Link from "next/link";
import { listRequests } from "@/lib/requests/store";
import { requestLabels, type RequestKind } from "@/lib/requests/model";
import { initials, toneFor } from "@/lib/initials";

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export async function RequestList({ kind, base, cursor, owner, limit }: {
  kind: RequestKind;
  base: string;
  cursor?: string;
  owner?: string;
  limit?: number;
}) {
  const { items: all, next } = await listRequests(kind, cursor, owner);
  const items = limit ? all.slice(0, limit) : all;
  return (
    <>
      {items.length === 0 ? (
        <p className="admin-empty">
          {cursor ? "There are no more requests on this page." : kind === "support" ? "No support tickets yet." : "No manuscript submissions yet."}
        </p>
      ) : (
        <ul className={limit ? undefined : "admin-card !p-2 sm:!p-3"}>
          {items.map((request) => (
            <li key={request._id}>
              <Link href={`${base}/${request._id}`} prefetch={false} className="admin-row">
                <span className={`avatar ${toneFor(request.authorName)}`} aria-hidden="true">{initials(request.authorName)}</span>
                <span className="grow-text">
                  <strong>{request.title}</strong>
                  <span>{!owner && <>{request.authorName} · </>}<time dateTime={request.updatedAt.toISOString()}>{dateFormat.format(request.updatedAt)}</time></span>
                </span>
                <span className="request-status" data-status={request.status}>{requestLabels[request.status]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {!limit && (next || cursor) && (
        <nav aria-label="Request pages" className="mt-5 flex flex-wrap gap-3">
          {cursor && <Link href={base} className="btn-secondary" prefetch={false}>Back to newest</Link>}
          {next && <Link href={`${base}?after=${next}`} className="btn-secondary" prefetch={false}>Older requests</Link>}
        </nav>
      )}
    </>
  );
}
