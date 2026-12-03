import { APIError } from "better-auth/api";

export async function sendAccountEmail(to: string, subject: string, purpose: string, url: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  if (!key || !from) {
    throw new APIError("SERVICE_UNAVAILABLE", { message: "Account email is temporarily unavailable." });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text: `${purpose}\n\n${url}\n\nIf you didn’t request this, you can ignore this email.`,
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);

  if (!response?.ok) {
    throw new APIError("SERVICE_UNAVAILABLE", { message: "Account email could not be sent. Please try again." });
  }
}
