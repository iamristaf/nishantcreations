"use client";

import Link from "next/link";
import { Bell, BellRing, CheckCheck, Headphones, MessageCircle, RefreshCw, BookOpenCheck } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Item = { id: string; kind: "ticket" | "manuscript" | "reply" | "status"; title: string; body: string; href: string; createdAt: string; read: boolean };
type Payload = { unread: number; items: Item[] };

const icons = { ticket: Headphones, manuscript: BookOpenCheck, reply: MessageCircle, status: RefreshCw };

function ago(iso: string) {
  const seconds = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 1000));
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.round(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)}h ago`;
  return `${Math.round(seconds / 86400)}d ago`;
}

export function NotificationBell({ audience }: { audience: "admin" | "user" }) {
  const [data, setData] = useState<Payload>({ unread: 0, items: [] });
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Item | null>(null);
  const seen = useRef<Set<string> | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const url = `/api/notifications/${audience}`;

  const load = useCallback(async () => {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) return;
      const next = await response.json() as Payload;
      // Announce notifications that arrived after the first load.
      if (seen.current) {
        const fresh = next.items.find((item) => !item.read && !seen.current!.has(item.id));
        if (fresh) { setToast(fresh); setTimeout(() => setToast((current) => current?.id === fresh.id ? null : current), 6000); }
      }
      seen.current = new Set(next.items.map((item) => item.id));
      setData(next);
    } catch { /* offline: try again on the next tick */ }
  }, [url]);

  useEffect(() => {
    void load();
    const timer = setInterval(() => { if (document.visibilityState === "visible") void load(); }, 15_000);
    const wake = () => { if (document.visibilityState === "visible") void load(); };
    document.addEventListener("visibilitychange", wake);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", wake); };
  }, [load]);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    const esc = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  async function mark(body: { ids?: string[]; all?: boolean }) {
    setData((d) => ({
      unread: body.all ? 0 : Math.max(0, d.unread - (body.ids?.filter((id) => d.items.find((i) => i.id === id && !i.read)).length ?? 0)),
      items: d.items.map((i) => body.all || body.ids?.includes(i.id) ? { ...i, read: true } : i),
    }));
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => undefined);
  }

  return (
    <div className="notif" ref={root}>
      <button type="button" className="notif-button" aria-label={data.unread ? `Notifications, ${data.unread} unread` : "Notifications"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {data.unread ? <BellRing size={19} aria-hidden="true" /> : <Bell size={19} aria-hidden="true" />}
        {data.unread > 0 && <span className="notif-badge">{data.unread > 9 ? "9+" : data.unread}</span>}
      </button>

      {open && (
        <div className="notif-panel" role="dialog" aria-label="Notifications">
          <div className="notif-head">
            <strong>Notifications</strong>
            <button type="button" disabled={data.unread === 0} onClick={() => void mark({ all: true })}><CheckCheck size={15} aria-hidden="true" /> Mark all read</button>
          </div>
          {data.items.length === 0 ? <p className="notif-empty">You’re all caught up.</p> : (
            <ul>
              {data.items.map((item) => {
                const Icon = icons[item.kind];
                return (
                  <li key={item.id}>
                    <Link href={item.href} prefetch={false} data-read={item.read} onClick={() => { setOpen(false); if (!item.read) void mark({ ids: [item.id] }); }}>
                      <span className="notif-icon"><Icon size={16} aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1"><strong>{item.title}</strong>{item.body && <span>{item.body}</span>}<time dateTime={item.createdAt}>{ago(item.createdAt)}</time></span>
                      {!item.read && <i aria-label="Unread" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {toast && (
        <Link href={toast.href} prefetch={false} className="notif-toast" role="status" onClick={() => { setToast(null); void mark({ ids: [toast.id] }); }}>
          <BellRing size={18} aria-hidden="true" />
          <span><strong>{toast.title}</strong>{toast.body && <span>{toast.body}</span>}</span>
        </Link>
      )}
    </div>
  );
}
