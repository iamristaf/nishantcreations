import Link from "next/link";
import { manuscriptGuidance, manuscriptStages, requestLabels } from "@/lib/requests/model";
import type { WebsiteRequest } from "@/lib/requests/store";
import { initials, toneFor } from "@/lib/initials";
import { SubmissionSections } from "@/components/admin/SubmissionSections";
import { LiveChat } from "./LiveChat";

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function fieldLabel(key: string) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (first) => first.toUpperCase());
}

export function RequestDetail({ item, studio, received = false }: { item: WebsiteRequest; studio: boolean; received?: boolean }) {
  const base = studio ? "/studio-access/inbox" : "/account/requests";
  const support = item.kind === "support";
  const chat = (
    <LiveChat kind={item.kind} id={item._id} studio={studio} authorName={item.authorName}
      original={support ? { body: item.message, createdAt: item.createdAt.toISOString() } : undefined}
      initial={{ revision: item.revision, status: item.status, replies: item.replies.map((r) => ({ body: r.body, sender: r.sender, createdAt: r.createdAt.toISOString() })) }} />
  );

  const details = (
    <aside className="admin-card grid content-start gap-1 self-start" aria-label="Request details">
      <h2 className="!mb-2">Details</h2>
      <dl>
        {studio && <div className="profile-field"><dt>From</dt><dd>{item.authorName}</dd></div>}
        {studio && <div className="profile-field"><dt>Email</dt><dd>{item.authorEmail}</dd></div>}
        <div className="profile-field"><dt>Status</dt><dd><span className="request-status" data-status={item.status}>{requestLabels[item.status]}</span></dd></div>
        <div className="profile-field"><dt>Reference</dt><dd>#{item._id.slice(-8).toUpperCase()}</dd></div>
        <div className="profile-field"><dt>Type</dt><dd>{support ? item.category : "Manuscript"}</dd></div>
        <div className="profile-field"><dt>Opened</dt><dd>{dateFormat.format(item.createdAt)}</dd></div>
        <div className="profile-field"><dt>Updated</dt><dd>{dateFormat.format(item.updatedAt)}</dd></div>
      </dl>
    </aside>
  );

  const stageIndex = item.status === "submitted" ? 0 : item.status === "in-review" ? 1 : 2;
  const guidance = !support && !studio ? manuscriptGuidance[item.status as keyof typeof manuscriptGuidance] : null;
  const tracker = guidance && (
    <section className="status-card" data-status={item.status} aria-label="Submission status">
      <ol className="stepper">
        {manuscriptStages.map((stage, index) => {
          const final = index === 2;
          const label = final && stageIndex === 2 ? requestLabels[item.status] : stage.label;
          return (
            <li key={stage.status} data-state={index < stageIndex ? "done" : index === stageIndex ? "current" : "todo"}
              data-outcome={final && stageIndex === 2 ? item.status : undefined} aria-current={index === stageIndex ? "step" : undefined}>
              <span className="step-dot" aria-hidden="true">{index < stageIndex || (final && index === stageIndex) ? "✓" : index + 1}</span>
              <span className="step-label">{label}</span>
              <span className="step-hint">{final && stageIndex === 2 ? "Final outcome" : stage.hint}</span>
            </li>
          );
        })}
      </ol>
      <div className="status-message">
        <h2>{guidance.title}</h2>
        <p>{guidance.text}</p>
      </div>
    </section>
  );

  const submission = !support && (
    <section aria-label="Submission" className="admin-card">
      <h2 className="!mb-3">{studio ? "Submission" : "Your submission"}</h2>
      {studio ? (
        <dl className="grid gap-4 sm:grid-cols-2">
          {Object.entries(item.submission).filter(([, value]) => value !== undefined && value !== "" && (!Array.isArray(value) || value.length > 0)).map(([key, value]) => (
            <div key={key} className={String(value).length > 100 ? "sm:col-span-2" : ""}>
              <dt className="editorial-label">{fieldLabel(key)}</dt>
              <dd className="mt-1 whitespace-pre-wrap break-words text-sm">{Array.isArray(value) ? value.join(", ") : typeof value === "boolean" ? value ? "Yes" : "No" : value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <dl>
            <div className="profile-field"><dt>Story title</dt><dd>{item.submission.storyTitle}</dd></div>
            <div className="profile-field"><dt>Genre</dt><dd>{item.submission.genre}</dd></div>
            <div className="profile-field"><dt>Language</dt><dd>{item.submission.manuscriptLanguage}</dd></div>
            {item.submission.approximateWordCount && <div className="profile-field"><dt>Word count</dt><dd>{item.submission.approximateWordCount}</dd></div>}
          </dl>
          <p className="editorial-label mt-5">Your pitch</p>
          <p className="mt-1 whitespace-pre-wrap break-words">{item.submission.oneLinePitch}</p>
        </>
      )}
    </section>
  );

  if (studio) {
    const sub = item.kind === "manuscripts" ? item.submission : null;
    const facts = sub
      ? [["Genre", sub.genre], ["Language", sub.manuscriptLanguage], ["Audience", sub.targetAudience], ["Words", sub.approximateWordCount || "—"]]
      : [["Category", support ? item.category : ""], ["Reference", `#${item._id.slice(-8).toUpperCase()}`]];
    return (
      <div className="grid gap-6">
        <nav className="studio-breadcrumb !mb-0" aria-label="Breadcrumb">
          <Link href={`${base}/${item.kind}`}>← {support ? "Support tickets" : "Manuscripts"}</Link>
        </nav>
        <section className="admin-card admin-summary" aria-label="Summary">
          <span className={`avatar avatar-lg ${toneFor(item.authorName)}`} aria-hidden="true">{initials(item.authorName)}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="!mb-0 text-xl font-semibold">{item.authorName}</h2>
              <span className="request-status" data-status={item.status}>{requestLabels[item.status]}</span>
            </div>
            <p className="break-all text-sm" style={{ color: "var(--muted)" }}>{item.authorEmail} · Opened {dateFormat.format(item.createdAt)}</p>
            <dl className="summary-facts">
              {facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </section>
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div className="grid min-w-0 gap-3 xl:order-1">
            {sub ? (
              <>
                <h2 className="admin-section-title">Submission details</h2>
                <SubmissionSections data={sub} />
              </>
            ) : (
              <section className="admin-card"><h2 className="!mb-2">{item.kind === "support" ? item.category : ""}</h2><p className="whitespace-pre-wrap break-words text-sm" style={{ color: "var(--muted)" }}>Original message is shown at the top of the conversation.</p></section>
            )}
          </div>
          <div className="min-w-0 xl:sticky xl:top-20 xl:order-2">{chat}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-container studio-content">
      <nav className="studio-breadcrumb" aria-label="Breadcrumb">
        <Link href={`${base}/${item.kind}`}>← {support ? "Support tickets" : "Manuscript submissions"}</Link>
      </nav>
      {received && <p className="request-status mb-4" data-status="resolved" role="status">{support ? "Your ticket is open" : "Your submission was received"}</p>}
      {!studio && (
        <header className="mb-6">
          <p className="auth-studio-name">{support ? "Support ticket" : "Manuscript submission"}</p>
          <h1 className="break-words text-3xl font-semibold sm:text-4xl">{item.title}</h1>
        </header>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="grid min-w-0 gap-6">{tracker}{submission}{chat}</div>
        {details}
      </div>
    </div>
  );
}
