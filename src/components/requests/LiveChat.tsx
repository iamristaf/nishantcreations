"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { replyToSupportTicket } from "@/app/account/requests/actions";
import { reviewRequest } from "@/app/studio-access/inbox/actions";
import { initials, toneFor } from "@/lib/initials";
import {
  manuscriptStatuses, requestLabels, supportStatuses, userCanReply, type RequestKind, type RequestStatus,
} from "@/lib/requests/model";

export type ChatReply = { body: string; sender: "studio" | "user"; createdAt: string };
type Snapshot = { revision: number; status: RequestStatus; replies: ChatReply[] };

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const POLL_MS = 3000;

export function LiveChat({ kind, id, studio, authorName, original, initial }: {
  kind: RequestKind;
  id: string;
  studio: boolean;
  authorName: string;
  original?: { body: string; createdAt: string };
  initial: Snapshot;
}) {
  const router = useRouter();
  const support = kind === "support";
  const [snap, setSnap] = useState(initial);
  const snapRef = useRef(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; error?: boolean }>({ text: "" });
  const [online, setOnline] = useState(true);
  const log = useRef<HTMLOListElement>(null);
  const stick = useRef(true);
  const form = useRef<HTMLFormElement>(null);

  const apply = useCallback((next: Snapshot) => {
    const previous = snapRef.current;
    snapRef.current = next;
    setSnap(next);
    // Server-rendered parts of the page (progress tracker, details) follow status changes.
    if (next.status !== previous.status) router.refresh();
  }, [router]);

  const poll = useCallback(async (force = false) => {
    try {
      const rev = force ? "" : `?rev=${snapRef.current.revision}`;
      const response = await fetch(`/api/requests/${kind}/${id}${rev}`, { cache: "no-store" });
      if (!response.ok) { setOnline(false); return; }
      setOnline(true);
      const data = await response.json() as Snapshot | { unchanged: true };
      if ("unchanged" in data) return;
      if (data.revision !== snapRef.current.revision) apply(data);
    } catch { setOnline(false); }
  }, [kind, id, apply]);

  useEffect(() => {
    const tick = () => { if (document.visibilityState === "visible") void poll(); };
    const timer = setInterval(tick, POLL_MS);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", tick); };
  }, [poll]);

  // Keep the newest message in view unless the reader scrolled up.
  useEffect(() => {
    const element = log.current;
    if (element && stick.current) element.scrollTop = element.scrollHeight;
  }, [snap.replies.length]);

  const messages = [
    ...(original ? [{ key: "original", mine: !studio, who: studio ? authorName : "You", body: original.body, at: original.createdAt, original: true, fromStudio: false }] : []),
    ...snap.replies.map((reply, index) => ({
      key: String(index),
      mine: studio ? reply.sender === "studio" : reply.sender === "user",
      who: reply.sender === "studio" ? "Nishant Creations" : studio ? authorName : "You",
      body: reply.body, at: reply.createdAt, original: false, fromStudio: reply.sender === "studio",
    })),
  ];

  const canReply = studio || userCanReply(kind, snap.status);
  const statuses = support ? supportStatuses : manuscriptStatuses;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    const data = new FormData(element);
    const message = String(data.get("reply") ?? "");
    setBusy(true);
    setNotice({ text: "" });
    try {
      const result = studio
        ? await reviewRequest(kind, id, snapRef.current.revision, String(data.get("status") ?? snapRef.current.status), message)
        : await replyToSupportTicket(kind, id, snapRef.current.revision, message);
      if (!result.saved) {
        setNotice({ text: result.error || "The message couldn’t be sent.", error: true });
        await poll(true);
        return;
      }
      element.reset();
      stick.current = true;
      await poll(true);
    } catch {
      setNotice({ text: "The message couldn’t be sent. Try again.", error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="chat" aria-label={support ? "Conversation" : "Editorial updates"}>
      <div className="chat-head">
        <h2>{support ? "Conversation" : "Editorial updates"}</h2>
        <span className="flex items-center gap-3">
          <span className="chat-live" data-online={online} title={online ? "Messages update automatically" : "Reconnecting…"}>{online ? "Live" : "Reconnecting…"}</span>
          <span className="request-status" data-status={snap.status}>{requestLabels[snap.status]}</span>
        </span>
      </div>
      <ol className="chat-log" ref={log} onScroll={(e) => { const el = e.currentTarget; stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80; }}>
        {messages.length === 0 && <li className="chat-empty">No messages yet. {studio ? "Send the first reply below." : support ? "We’ll reply here." : "Feedback from the editors will appear here."}</li>}
        {messages.map((m) => (
          <li key={m.key} className={`chat-msg ${m.mine ? "is-mine" : ""} ${m.original ? "chat-original" : ""} ${m.fromStudio ? "tone-amber" : "tone-teal"}`}>
            <span className={`avatar ${m.fromStudio ? "tone-amber" : toneFor(m.who)}`} aria-hidden="true">{m.fromStudio ? "NC" : initials(m.who)}</span>
            <div className="chat-bubble">
              <span className="chat-who">{m.who}</span>
              <p>{m.body}</p>
              <time dateTime={m.at}>{dateFormat.format(new Date(m.at))}</time>
            </div>
          </li>
        ))}
      </ol>

      {canReply ? (
        <div className="chat-composer">
          <form ref={form} method="post" className="grid gap-3" onSubmit={submit}>
            <label className="sr-only" htmlFor={`reply-${id}`}>{studio ? "Reply to the requester" : "Add a reply"}</label>
            <textarea id={`reply-${id}`} name="reply" className="form-textarea" placeholder={studio ? "Write a reply to the requester (optional when only changing status)…" : "Write a reply…"}
              rows={3} required={!studio} maxLength={4000}
              onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey || (!event.shiftKey && !studio)) && event.key === "Enter") { event.preventDefault(); form.current?.requestSubmit(); } }} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              {studio ? (
                <label className="flex items-center gap-2 text-sm font-semibold">
                  Status
                  <select name="status" className="form-select !w-auto !py-2" defaultValue={snap.status} key={snap.status}>
                    {statuses.map((value) => <option key={value} value={value}>{requestLabels[value]}</option>)}
                  </select>
                </label>
              ) : <span className="text-xs" style={{ color: "var(--muted)" }}>Enter to send · Shift + Enter for a new line</span>}
              <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Sending…" : studio ? "Save & send" : "Send"}</button>
            </div>
            {notice.text && <p role={notice.error ? "alert" : "status"} className={notice.error ? "error-text" : "text-sm"}>{notice.text}</p>}
          </form>
        </div>
      ) : support ? <p className="chat-closed">This ticket is resolved. Open a new ticket if you need more help.</p>
        : <p className="chat-locked">{snap.status === "submitted" ? "Messaging opens once an editor starts reviewing your manuscript." : "Messaging is closed for this manuscript. The editorial team will contact you by email if anything else is needed."}</p>}
    </section>
  );
}
