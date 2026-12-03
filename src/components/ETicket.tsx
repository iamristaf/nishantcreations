"use client";

import { useEffect, useRef, useState } from "react";
import type { Ticket } from "@/lib/tickets";
import { buildQRPayload } from "@/lib/tickets";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

export function ETicket({ ticket, rawToken }: { ticket: Ticket; rawToken: string | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrReady, setQrReady] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const qrPayload = rawToken ? buildQRPayload(ticket.id, rawToken) : null;

  useEffect(() => {
    if (!qrPayload || !canvasRef.current) return;
    let cancelled = false;

    import("qrcode").then((QRCode) => {
      if (cancelled || !canvasRef.current) return;
      QRCode.toCanvas(canvasRef.current, qrPayload, {
        width: 160,
        margin: 1,
        color: { dark: "#0D0D0D", light: "#FFFFFF" },
        errorCorrectionLevel: "H",
      })
        .then(() => { if (!cancelled) setQrReady(true); })
        .catch((err: unknown) => console.error("QR error:", err));
    });

    return () => { cancelled = true; };
  }, [qrPayload]);

  const handleDownload = () => {
    setDownloading(true);
    const qrDataUrl = canvasRef.current?.toDataURL("image/png") || "";
    const win = window.open("", "_blank");
    if (!win) { setDownloading(false); return; }
    win.document.write(`<!DOCTYPE html><html><head><title>RISTAF FEST Ticket</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:system-ui,sans-serif}
    .ticket{max-width:540px;margin:40px auto;border:2px solid #0D0D0D}
    .hdr{background:#0D0D0D;padding:24px 28px;color:#fff}
    .hdr h1{font-size:22px;font-weight:700;margin-bottom:4px}
    .hdr p{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#999}
    .badge{display:inline-block;background:#fff;color:#0D0D0D;font-size:10px;font-weight:700;padding:3px 10px;text-transform:uppercase;letter-spacing:.1em;margin-top:10px}
    .body{padding:24px 28px;display:flex;gap:20px;align-items:flex-start}
    .info{flex:1}.row{margin-bottom:14px}
    .lbl{font-size:9px;text-transform:uppercase;letter-spacing:.1em;color:#999;margin-bottom:2px}
    .val{font-size:13px;color:#0D0D0D;font-weight:600}
    .val-sm{font-size:11px;color:#0D0D0D}
    .qr img{width:140px;height:140px;display:block}
    .footer{border-top:1px solid #eee;padding:12px 28px;font-size:9px;color:#999;text-transform:uppercase;letter-spacing:.08em}
    .warn{font-size:9px;color:#666;padding:10px 28px;background:#fafaf8;border-top:1px solid #eee}
    @media print{@page{margin:0}body{margin:0}.ticket{margin:0;border:none}}</style>
    </head><body><div class="ticket">
    <div class="hdr"><h1>RISTAF FEST</h1><p>KRB Cineplex &middot; Bahadurgarh &middot; 5 August 2027</p>
    <div class="badge">${ticket.ticket_type === "vip" ? "VIP" : "General Admission"}</div></div>
    <div class="body"><div class="info">
    <div class="row"><div class="lbl">Name</div><div class="val">${ticket.name}</div></div>
    <div class="row"><div class="lbl">Mobile</div><div class="val">${ticket.phone}</div></div>
    <div class="row"><div class="lbl">Email</div><div class="val-sm">${ticket.email}</div></div>
    <div class="row"><div class="lbl">Payment ID</div><div class="val-sm">${ticket.razorpay_payment_id}</div></div>
    <div class="row"><div class="lbl">Ticket ID</div><div class="val-sm" style="font-size:9px;color:#999">${ticket.id}</div></div>
    <div class="row"><div class="lbl">Issued</div><div class="val-sm">${formatDateTime(ticket.created_at)}</div></div>
    </div>${qrDataUrl ? `<div class="qr"><img src="${qrDataUrl}" alt="QR"/><div style="font-size:9px;text-align:center;color:#999;margin-top:4px">Scan to verify</div></div>` : ""}
    </div><div class="warn">Present this ticket at venue. QR scanned once for entry. Do not share.</div>
    <div class="footer">Nishant Creations &middot; nishantcreations.com</div>
    </div><script>window.onload=function(){window.print()}</script></body></html>`);
    win.document.close();
    setDownloading(false);
  };

  return (
    <div className="border border-ink dark:border-night-text overflow-hidden">
      <div className="bg-ink dark:bg-night-text p-8">
        <p className="text-xs font-sans font-medium tracking-widest uppercase text-gray-400 dark:text-ink-muted mb-2" style={{ letterSpacing: "0.16em" }}>
          E-Ticket · Nishant Creations
        </p>
        <h2 className="font-sans text-3xl text-white dark:text-ink font-medium mb-1">RISTAF FEST</h2>
        <p className="text-sm text-gray-300 dark:text-ink-muted font-sans">KRB Cineplex · Bahadurgarh · 5 August 2027</p>
        <div className="inline-block mt-4 bg-white dark:bg-ink px-4 py-1.5">
          <span className="text-ink dark:text-white font-sans text-xs font-bold tracking-widest uppercase">
            {ticket.ticket_type === "vip" ? "VIP" : "General Admission"}
          </span>
        </div>
      </div>

      <div className="p-8 flex flex-col sm:flex-row gap-8">
        <div className="flex-1 grid grid-cols-1 gap-5">
          {[
            { label: "Name", value: ticket.name },
            { label: "Mobile", value: ticket.phone },
            { label: "Email", value: ticket.email },
            { label: "Payment ID", value: ticket.razorpay_payment_id },
            { label: "Event Date", value: formatDate("2027-08-05T00:00:00+05:30") },
            { label: "Issued", value: formatDateTime(ticket.created_at) },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="eyebrow mb-1">{label}</p>
              <p className="text-sm font-sans text-ink dark:text-night-text font-medium break-all">{value}</p>
            </div>
          ))}
          <div>
            <p className="eyebrow mb-1">Ticket ID</p>
            <p className="text-[10px] font-mono text-ink-light dark:text-night-subtle break-all">{ticket.id}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 flex-shrink-0">
          <div className="w-[160px] h-[160px] bg-white border border-rule dark:border-night-rule flex items-center justify-center overflow-hidden">
            {qrPayload ? (
              <canvas ref={canvasRef} />
            ) : (
              <p className="text-[10px] text-ink-muted text-center font-sans px-3 leading-relaxed">
                QR unavailable. Show Payment ID at venue.
              </p>
            )}
          </div>
          {qrReady && (
            <p className="text-[10px] font-sans text-ink-light dark:text-night-subtle text-center">Scan at venue for entry</p>
          )}
        </div>
      </div>

      <div className="border-t border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface px-8 py-4">
        <p className="text-xs font-sans text-ink-muted dark:text-night-muted leading-relaxed">
          Present this ticket at venue. QR is scanned once for entry. Do not share — each QR can only be used once.
        </p>
      </div>

      <div className="border-t border-rule dark:border-night-rule px-8 py-5">
        <button onClick={handleDownload} disabled={downloading} className="btn-primary text-sm py-3 px-6 disabled:opacity-60">
          {downloading ? "Preparing..." : "Download / Print Ticket"}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </button>
      </div>
    </div>
  );
}