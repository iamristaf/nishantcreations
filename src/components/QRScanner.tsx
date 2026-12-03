"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { parseQRPayload } from "@/lib/tickets";

type VerifyResult = {
  valid: boolean;
  reason?: string;
  ticket?: { name: string; type: string; phone: string; payment_id?: string };
};

export function QRScanner({ pin }: { pin: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const controlsRef = useRef<{ stop: () => void } | null>(null);
  const scanningRef = useRef(false);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [loading, setLoading] = useState(false);

  // Clean up on unmount
  useEffect(() => {
    return () => { doStop(); };
  }, []);

  const doStop = () => {
    scanningRef.current = false;
    // Stop zxing controls if active
    try { controlsRef.current?.stop(); } catch { /* ignore */ }
    controlsRef.current = null;
    // Stop all camera tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => { t.stop(); });
      streamRef.current = null;
    }
    // Clear video source
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const handleScan = useCallback(async (payload: string) => {
    if (!scanningRef.current) return;
    scanningRef.current = false;
    doStop();
    setVerifying(true);

    const parsed = parseQRPayload(payload);
    if (!parsed) {
      setResult({ valid: false, reason: "This QR code is not a valid RISTAF FEST ticket." });
      setVerifying(false);
      return;
    }

    const res = await fetch("/api/tickets/verify-scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticketId: parsed.ticketId, token: parsed.token, pin }),
    });
    const data = await res.json();
    setResult(data);
    setVerifying(false);
  }, [pin]);

  const startCamera = async () => {
    setCameraError("");
    setResult(null);
    setLoading(true);

    try {
      // Explicitly request camera — works on both desktop and mobile
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: "environment" }, // rear camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (!videoRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        setLoading(false);
        return;
      }

      videoRef.current.srcObject = stream;
      videoRef.current.setAttribute("playsinline", "true"); // iOS Safari requirement
      await videoRef.current.play();

      setCameraActive(true);
      scanningRef.current = true;
      setLoading(false);

      // Load zxing and start decoding
      const { BrowserQRCodeReader } = await import("@zxing/browser");
      const reader = new BrowserQRCodeReader();

      // decodeFromStream uses the stream directly — no reset() needed
      const controls = reader.decodeFromStream(stream, videoRef.current, (res, err) => {
        if (res && scanningRef.current) {
          handleScan(res.getText());
        }
        void err; // no-QR-found errors are normal, suppress them
      });

      controlsRef.current = controls as unknown as { stop: () => void };

    } catch (err: unknown) {
      console.error("Camera error:", err);
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("Permission") || msg.includes("denied") || msg.includes("NotAllowed")) {
        setCameraError("Camera permission denied. Please allow camera access in your browser settings and try again.");
      } else if (msg.includes("NotFound") || msg.includes("DevicesNotFound")) {
        setCameraError("No camera found on this device.");
      } else {
        setCameraError("Could not start camera. Please try again.");
      }
      doStop();
      setLoading(false);
    }
  };

  const stopCamera = () => {
    doStop();
  };

  const reset = () => {
    setResult(null);
    setCameraError("");
    startCamera();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Camera viewport */}
      <div className="relative w-full max-w-sm aspect-square border-2 border-ink dark:border-night-text bg-black overflow-hidden rounded-sm">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          muted
          autoPlay
        />

        {/* Corner frame when scanning */}
        {cameraActive && !verifying && !result && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-white" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-white" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-white" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-white" />
              <p className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-white text-[10px] whitespace-nowrap font-sans">
                Align QR within frame
              </p>
            </div>
          </div>
        )}

        {!cameraActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-paper-soft dark:bg-night-surface">
            <p className="text-sm font-sans text-ink-muted dark:text-night-muted text-center px-4">
              {loading ? "Starting camera..." : "Camera not active"}
            </p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        {!cameraActive ? (
          <button
            onClick={startCamera}
            disabled={loading}
            className="btn-primary text-sm py-3 px-8 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Starting...
              </span>
            ) : "Start Scanner"}
          </button>
        ) : (
          <button onClick={stopCamera} className="btn-secondary text-sm py-3 px-8">
            Stop Scanner
          </button>
        )}
      </div>

      {cameraError && (
        <div className="border border-red-200 dark:border-red-900 bg-red-50 dark:bg-[#1A0000] px-5 py-4 max-w-sm w-full">
          <p className="text-sm text-red-700 dark:text-red-400 font-sans leading-relaxed">{cameraError}</p>
        </div>
      )}

      {verifying && (
        <div className="flex items-center gap-3 text-sm font-sans text-ink-muted dark:text-night-muted">
          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Verifying ticket...
        </div>
      )}

      {/* Result */}
      {result && (
        <div className={`w-full max-w-sm border p-6 ${
          result.valid
            ? "border-green-400 dark:border-green-700 bg-green-50 dark:bg-[#0A1A0A]"
            : "border-red-300 dark:border-red-900 bg-red-50 dark:bg-[#1A0000]"
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 flex items-center justify-center flex-shrink-0 ${result.valid ? "bg-green-600" : "bg-red-600"}`}>
              {result.valid ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              )}
            </div>
            <p className={`font-sans text-xl font-medium ${result.valid ? "text-green-800 dark:text-green-400" : "text-red-800 dark:text-red-400"}`}>
              {result.valid ? "Entry Granted" : "Entry Denied"}
            </p>
          </div>

          {result.ticket && (
            <div className="flex flex-col gap-2 mb-4">
              <div>
                <p className="text-[10px] text-ink-light uppercase tracking-wider">Name</p>
                <p className="text-sm font-sans font-medium text-ink dark:text-night-text">{result.ticket.name}</p>
              </div>
              <div>
                <p className="text-[10px] text-ink-light uppercase tracking-wider">Ticket Type</p>
                <p className="text-sm font-sans font-medium text-ink dark:text-night-text uppercase">{result.ticket.type}</p>
              </div>
              <div>
                <p className="text-[10px] text-ink-light uppercase tracking-wider">Mobile</p>
                <p className="text-sm font-sans font-medium text-ink dark:text-night-text">{result.ticket.phone}</p>
              </div>
              {result.ticket.payment_id && (
                <div>
                  <p className="text-[10px] text-ink-light uppercase tracking-wider">Payment ID</p>
                  <p className="text-xs font-sans text-ink-muted dark:text-night-muted">{result.ticket.payment_id}</p>
                </div>
              )}
            </div>
          )}

          {result.reason && (
            <p className="text-xs font-sans text-red-700 dark:text-red-400 leading-relaxed mb-4">{result.reason}</p>
          )}

          <button onClick={reset} className="btn-primary text-sm py-2.5 px-5 w-full">
            Scan Next Ticket
          </button>
        </div>
      )}
    </div>
  );
}