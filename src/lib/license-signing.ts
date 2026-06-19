// lib/license-signing.ts
//
// Signs the small token the Browser Memory extension verifies locally
// (src/lib/license.ts -> verifySignedToken). This file must only ever run
// server-side — it touches LICENSE_SIGNING_PRIVATE_KEY, which is the
// private half of the keypair and must never reach a browser bundle.
//
// Token shape: `${base64(payloadJSON)}.${base64(signature)}`
// The extension decodes payloadB64 to raw bytes and verifies the signature
// over those exact bytes with Ed25519 — so we sign the same raw UTF-8
// bytes we then base64-encode, not the base64 string itself.

import crypto from "node:crypto";

interface LicensePayload {
  key: string;
  deviceId: string;
  status: "pro";
  exp: number; // epoch ms
}

let cachedPrivateKey: crypto.KeyObject | null = null;

function getPrivateKey(): crypto.KeyObject {
  if (cachedPrivateKey) return cachedPrivateKey;
  const b64 = process.env.LICENSE_SIGNING_PRIVATE_KEY;
  if (!b64) {
    throw new Error(
      "LICENSE_SIGNING_PRIVATE_KEY is not set. Run `node scripts/generate-signing-keypair.mjs` and set the printed values as environment variables."
    );
  }
  cachedPrivateKey = crypto.createPrivateKey({
    key: Buffer.from(b64, "base64"),
    format: "der",
    type: "pkcs8",
  });
  return cachedPrivateKey;
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export function signLicenseToken(key: string, deviceId: string): { signedToken: string; issuedAt: number } {
  const issuedAt = Date.now();
  const payload: LicensePayload = {
    key,
    deviceId,
    status: "pro",
    exp: issuedAt + THIRTY_DAYS_MS,
  };

  const payloadBytes = Buffer.from(JSON.stringify(payload), "utf8");
  const signature = crypto.sign(null, payloadBytes, getPrivateKey());

  const signedToken = `${payloadBytes.toString("base64")}.${signature.toString("base64")}`;
  return { signedToken, issuedAt };
}
