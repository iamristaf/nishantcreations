// lib/license-store.ts

import { supabaseAdmin } from "./supabase-admin";
import { generateLicenseKey } from "./license-key";

export interface LicenseRow {
  key: string;
  email: string | null;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  purchase_date: string;
  activation_count: number;
  max_activations: number;
  device_ids: string[];
  status: "active" | "revoked";
}

export async function getLicenseByPaymentId(paymentId: string): Promise<LicenseRow | null> {
  const { data, error } = await supabaseAdmin()
    .from("licenses")
    .select("*")
    .eq("razorpay_payment_id", paymentId)
    .maybeSingle();
  if (error) throw new Error(`Failed to look up license by payment: ${error.message}`);
  return data as LicenseRow | null;
}

/**
 * The single place a license is ever minted. Three callers can legitimately
 * reach this for the same payment — the client-side verify call right
 * after checkout, the Razorpay webhook (a safety net in case the client
 * call never lands — closed tab, network blip, the bug that caused this
 * function to exist in the first place), and the manual admin recovery
 * endpoint for anything that slipped through both. All three are made
 * idempotent here, keyed on `razorpay_payment_id`: whichever gets here
 * first creates the license, every other caller for the same payment just
 * gets the same key back instead of minting a duplicate.
 */
export async function issueLicenseForPayment(params: {
  razorpayPaymentId: string;
  razorpayOrderId: string;
  email?: string;
}): Promise<LicenseRow> {
  const existing = await getLicenseByPaymentId(params.razorpayPaymentId);
  if (existing) return existing;

  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    const key = generateLicenseKey();
    const { data, error } = await supabaseAdmin()
      .from("licenses")
      .insert({
        key,
        email: params.email ?? null,
        razorpay_order_id: params.razorpayOrderId,
        razorpay_payment_id: params.razorpayPaymentId,
      } as never)
      .select()
      .single();

    if (!error) return data as LicenseRow;

    // Two ways to land here on a *retry*, both fine to resolve by just
    // returning the existing row: (a) the license key string collided
    // (astronomically unlikely, loop generates a fresh one), or (b) a
    // concurrent request already inserted a row for this exact payment_id
    // (the unique constraint in sql/licenses.sql) — e.g. the webhook and
    // the client-side verify call both fired within milliseconds of each
    // other for the same payment.
    if (error.message.includes("razorpay_payment_id")) {
      const raceWinner = await getLicenseByPaymentId(params.razorpayPaymentId);
      if (raceWinner) return raceWinner;
    }
    lastError = error;
  }

  throw new Error(`Failed to issue license after retries: ${String(lastError)}`);
}

export async function getLicense(key: string): Promise<LicenseRow | null> {
  const { data, error } = await supabaseAdmin().from("licenses").select("*").eq("key", key).maybeSingle();
  if (error) throw new Error(`Failed to look up license: ${error.message}`);
  return data as LicenseRow | null;
}

/**
 * Registers a device against a license, enforcing the activation cap.
 * Idempotent: re-activating an already-registered device is always allowed
 * (e.g. reinstalling the extension on the same machine).
 */
export async function activateDevice(
  key: string,
  deviceId: string
): Promise<{ ok: true; license: LicenseRow } | { ok: false; reason: "not_found" | "revoked" | "max_devices" }> {
  const license = await getLicense(key);
  if (!license) return { ok: false, reason: "not_found" };
  if (license.status !== "active") return { ok: false, reason: "revoked" };

  if (license.device_ids.includes(deviceId)) {
    return { ok: true, license };
  }

  if (license.device_ids.length >= license.max_activations) {
    return { ok: false, reason: "max_devices" };
  }

  const { data, error } = await supabaseAdmin()
    .from("licenses")
    .update({
      device_ids: [...license.device_ids, deviceId],
      activation_count: license.activation_count + 1,
    } as never)
    .eq("key", key)
    .select()
    .single();

  if (error) throw new Error(`Failed to activate device: ${error.message}`);
  return { ok: true, license: data as LicenseRow };
}

export async function isDeviceValid(key: string, deviceId: string): Promise<LicenseRow | null> {
  const license = await getLicense(key);
  if (!license) return null;
  if (license.status !== "active") return null;
  if (!license.device_ids.includes(deviceId)) return null;
  return license;
}
