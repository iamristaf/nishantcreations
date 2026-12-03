export function authConfigured() {
  return Boolean(process.env.MONGODB_URI && (process.env.BETTER_AUTH_SECRET?.length ?? 0) >= 32);
}

export function googleConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.AUTH_EMAIL_FROM);
}

export function authOrigin() {
  const configuredUrl = process.env.BETTER_AUTH_URL;
  if (configuredUrl) return new URL(configuredUrl).origin;
  return process.env.NODE_ENV === "production" ? "https://nishantcreations.com" : "http://localhost:3000";
}
