import type { ABCWSubmissionFormData } from "./abcwSubmissionSchema";

export function generateABCWEmailHTML(
  data: ABCWSubmissionFormData,
  submissionId: string
): string {
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  });

  const row = (label: string, value: string | boolean | undefined) => {
    if (value === undefined || value === null || value === "") return "";
    const display = typeof value === "boolean" ? (value ? "Yes" : "No") : value;
    return `
      <tr>
        <td style="padding: 8px 12px; background:#f9f9f9; width:38%; font-size:12px; color:#555; font-weight:600; text-transform:uppercase; letter-spacing:0.05em; border-bottom:1px solid #eee; vertical-align:top;">${label}</td>
        <td style="padding: 8px 12px; font-size:13px; color:#111; border-bottom:1px solid #eee; vertical-align:top; white-space:pre-wrap;">${display}</td>
      </tr>`;
  };

  const fileRow = data.fileUrl
    ? `
      <tr>
        <td style="padding: 8px 12px; background:#f9f9f9; width:38%; font-size:12px; color:#555; font-weight:600; text-transform:uppercase; letter-spacing:0.05em; border-bottom:1px solid #eee; vertical-align:top;">Entry File</td>
        <td style="padding: 8px 12px; font-size:13px; border-bottom:1px solid #eee; vertical-align:top;">
          <a href="${data.fileUrl}" style="color:#0D0D0D; font-weight:600;">${data.fileName || "Download Entry"}</a>
        </td>
      </tr>`
    : "";

  const section = (title: string, rows: string) => `
    <div style="margin-bottom:32px;">
      <h3 style="font-family:Georgia,serif; margin:0 0 12px; padding:10px 12px; background:#0D0D0D; color:#fff; letter-spacing:0.06em; text-transform:uppercase; font-size:11px;">${title}</h3>
      <table style="width:100%; border-collapse:collapse; border:1px solid #eee;">
        ${rows}
      </table>
    </div>`;

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"/><title>ABCW Entry — Nishant Creations</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family:system-ui,sans-serif;">
  <div style="max-width:680px; margin:32px auto; background:#fff; border:1px solid #ddd;">

    <div style="background:#0D0D0D; padding:28px 32px;">
      <p style="color:#fff;font-size:16px;font-family:Georgia,serif;margin:0;font-weight:600;">Nishant Creations</p>
      <p style="color:#999;font-size:11px;margin:4px 0 0;letter-spacing:0.1em;text-transform:uppercase;">ABCW Contest Entry</p>
    </div>

    <div style="padding:20px 32px; background:#fafaf8; border-bottom:1px solid #eee; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <p style="margin:0; font-size:11px; color:#999; text-transform:uppercase; letter-spacing:0.08em;">Entry ID</p>
        <p style="margin:4px 0 0; font-size:13px; color:#0D0D0D; font-weight:600; font-family:monospace;">${submissionId}</p>
      </div>
      <div style="text-align:right;">
        <p style="margin:0; font-size:11px; color:#999; text-transform:uppercase; letter-spacing:0.08em;">Submitted On</p>
        <p style="margin:4px 0 0; font-size:13px; color:#0D0D0D;">${timestamp}</p>
      </div>
    </div>

    <div style="padding:32px;">

      ${section("Entrant Information", `
        ${row("Full Name", data.fullName)}
        ${row("Pen Name", data.penName)}
        ${row("Email", data.email)}
        ${row("Phone / WhatsApp", data.phone)}
        ${row("Age", data.age)}
        ${row("City", data.city)}
        ${row("Country", data.country)}
      `)}

      ${section("Entry Details", `
        ${row("Category", data.category)}
        ${row("Title of Entry", data.entryTitle)}
        ${row("Language", data.language)}
        ${row("Word Count", data.wordCount)}
        ${row("One-Line Description", data.logline)}
        ${fileRow}
      `)}

      ${section("Originality & Rights", `
        ${row("Confirmed Original Work?", data.isOriginalWork)}
        ${row("Agreed to Contest Rules?", data.agreesToRules)}
        ${row("AI Usage", data.aiUsage)}
      `)}

      ${section("Prize Preference (If 1st Place)", `
        ${row("Preference", data.prizePreference === "publishing" ? "Free Publishing with Full Copyright" : data.prizePreference === "cash" ? "₹500 Cash" : "")}
      `)}

    </div>

    <div style="padding:20px 32px; background:#0D0D0D; text-align:center;">
      <p style="margin:0; font-size:11px; color:#666; letter-spacing:0.06em; text-transform:uppercase;">
        Nishant Creations · ABCW Contest · nishantcreations.com
      </p>
    </div>
  </div>
</body>
</html>`;
}