import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { authConfigured } from "./config";
import { getSessionCookie } from "better-auth/cookies";
import { getAuth } from "./server";

export const getUserSession = cache(async () => {
  if (!authConfigured()) return null;
  const requestHeaders = await headers();
  if (!getSessionCookie(requestHeaders, { cookiePrefix: "nc" })) return null;
  return getAuth().api.getSession({ headers: requestHeaders });
});

export const getStudioSession = cache(async () => {
  if (!authConfigured()) return null;
  const requestHeaders = await headers();
  if (!getSessionCookie(requestHeaders, { cookiePrefix: "nc-studio" })) return null;
  const session = await getAuth("studio").api.getSession({ headers: requestHeaders });
  return session?.user.emailVerified ? session : null;
});

export async function requireStudioSession() {
  const session = await getStudioSession();
  if (!session) redirect("/studio-access/login");
  return session;
}
