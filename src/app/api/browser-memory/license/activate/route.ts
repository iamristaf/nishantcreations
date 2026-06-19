// app/api/browser-memory/license/activate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { activateDevice } from "@/lib/license-store";
import { signLicenseToken } from "@/lib/license-signing";

export const runtime = "nodejs";

// Permissive CORS: this is called from the extension's background service
// worker, which (with host_permissions covering this domain) isn't
// subject to the same-origin restriction a regular webpage would be — but
// setting this explicitly costs nothing and avoids surprises if that ever
// changes.
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const { key, deviceId } = await req.json();
    if (!key || !deviceId) {
      return NextResponse.json({ error: "Missing key or deviceId." }, { status: 400, headers: CORS_HEADERS });
    }

    const result = await activateDevice(String(key).toUpperCase().trim(), String(deviceId));

    if (!result.ok) {
      const status = result.reason === "not_found" ? 404 : result.reason === "max_devices" ? 409 : 403;
      const message =
        result.reason === "not_found"
          ? "We couldn't find that license key."
          : result.reason === "max_devices"
            ? "This license is already active on the maximum number of devices."
            : "This license has been revoked.";
      return NextResponse.json({ error: message }, { status, headers: CORS_HEADERS });
    }

    const { signedToken, issuedAt } = signLicenseToken(result.license.key, deviceId);
    return NextResponse.json({ signedToken, issuedAt }, { headers: CORS_HEADERS });
  } catch (err) {
    console.error("[license/activate]", err);
    return NextResponse.json({ error: "Activation failed. Please try again." }, { status: 500, headers: CORS_HEADERS });
  }
}
