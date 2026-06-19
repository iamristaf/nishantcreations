// app/api/browser-memory/license/validate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { isDeviceValid } from "@/lib/license-store";
import { signLicenseToken } from "@/lib/license-signing";

export const runtime = "nodejs";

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

    const license = await isDeviceValid(String(key).toUpperCase().trim(), String(deviceId));
    if (!license) {
      return NextResponse.json({ error: "License is no longer valid for this device." }, { status: 403, headers: CORS_HEADERS });
    }

    const { signedToken, issuedAt } = signLicenseToken(license.key, deviceId);
    return NextResponse.json({ signedToken, issuedAt }, { headers: CORS_HEADERS });
  } catch (err) {
    console.error("[license/validate]", err);
    return NextResponse.json({ error: "Validation failed." }, { status: 500, headers: CORS_HEADERS });
  }
}
