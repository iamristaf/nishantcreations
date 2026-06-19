// lib/license-key.ts

// Excludes visually ambiguous characters (0/O, 1/I/L) since this gets
// typed by hand into the extension's activation field.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function randomGroup(length: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export function generateLicenseKey(): string {
  return `BM-PRO-${randomGroup(4)}-${randomGroup(4)}-${randomGroup(4)}`;
}
