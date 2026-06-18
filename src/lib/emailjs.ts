import emailjs from "@emailjs/browser";
import type { SubmissionFormValues } from "./validations";
import { generateSubmissionId, formatTimestamp } from "./utils";

export interface EmailPayload {
  submissionId: string;
  timestamp: string;
  formData: SubmissionFormValues;
}

export function buildEmailHTML(payload: EmailPayload): string {
  const { submissionId, timestamp, formData: f } = payload;

  const row = (label: string, value: string | boolean | string[] | undefined | null) => {
    if (value === undefined || value === null || value === "") return "";
    const display = Array.isArray(value) ? value.join(", ") : String(value);
    return `
      <tr>
        <td style="padding:8px 12px;font-size:13px;color:#6B6B6B;font-weight:600;width:38%;vertical-align:top;border-bottom:1px solid #F0EFE9;">${label}</td>
        <td style="padding:8px 12px;font-size:13px;color:#111111;vertical-align:top;border-bottom:1px solid #F0EFE9;">${display}</td>
      </tr>`;
  };

  const section = (title: string, rows: string) => `
    <div style="margin-bottom:28px;">
      <h3 style="margin:0 0 12px 0;padding:8px 12px;background:#F5F5F3;font-family:Georgia,serif;font-size:14px;font-weight:600;color:#111111;letter-spacing:0.08em;text-transform:uppercase;border-left:3px solid #C8A96E;">${title}</h3>
      <table style="width:100%;border-collapse:collapse;">${rows}</table>
    </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Story Submission — ${submissionId}</title></head>
<body style="margin:0;padding:0;background:#F5F5F3;font-family:Georgia,serif;">
  <div style="max-width:680px;margin:32px auto;background:#FFFFFF;border:1px solid #E5E4E0;">
    
    <!-- Header -->
    <div style="padding:32px;border-bottom:1px solid #E5E4E0;text-align:center;">
      <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#C8A96E;font-family:Georgia,serif;">Story Submission</p>
      <h1 style="margin:0 0 8px 0;font-size:28px;font-weight:400;color:#111111;font-family:Georgia,serif;">Nishant Creations</h1>
      <p style="margin:0;font-size:13px;color:#6B6B6B;font-family:sans-serif;">New manuscript submission received</p>
    </div>

    <!-- Meta -->
    <div style="padding:20px 32px;background:#FAFAF8;border-bottom:1px solid #E5E4E0;display:flex;gap:24px;">
      <div style="flex:1;">
        <p style="margin:0 0 4px 0;font-size:11px;color:#6B6B6B;letter-spacing:0.1em;text-transform:uppercase;font-family:sans-serif;">Submission ID</p>
        <p style="margin:0;font-size:14px;color:#111111;font-weight:600;font-family:monospace;">${submissionId}</p>
      </div>
      <div style="flex:1;">
        <p style="margin:0 0 4px 0;font-size:11px;color:#6B6B6B;letter-spacing:0.1em;text-transform:uppercase;font-family:sans-serif;">Received At</p>
        <p style="margin:0;font-size:13px;color:#111111;font-family:sans-serif;">${timestamp}</p>
      </div>
    </div>

    <!-- Body -->
    <div style="padding:32px;">

      ${section("Section 1 — Author Information", [
        row("Full Name", f.fullName),
        row("Pen Name", f.penName),
        row("Email", f.email),
        row("Phone", f.phone),
        row("WhatsApp", f.whatsapp),
        row("Country", f.country),
        row("State / Province", f.state),
        row("City", f.city),
        row("Age", f.age),
        row("Preferred Language", f.preferredLanguage),
      ].join(""))}

      ${section("Section 2 — Author Background", [
        row("Published Before?", f.publishedBefore),
        row("Number of Books Published", f.numberOfBooksPublished),
        row("Book Titles", f.bookTitles),
        row("Publishing Method", f.publishingMethod),
        row("Years of Experience", f.yearsOfExperience),
        row("Writing Awards", f.writingAwards),
        row("Currently Writing Other Books?", f.currentlyWriting),
      ].join(""))}

      ${section("Section 3 — Story Information", [
        row("Story Title", f.storyTitle),
        row("Subtitle", f.subtitle),
        row("Series Name", f.seriesName),
        row("Genre", f.genre),
        row("Target Audience", f.targetAudience),
        row("Story Type", f.storyType),
        row("Manuscript Language", f.manuscriptLanguage),
      ].join(""))}

      ${section("Section 4 — Story Pitch", [
        row("One-Line Pitch", f.oneLinePitch),
        row("Short Pitch", f.shortPitch),
        row("Detailed Synopsis", f.detailedSynopsis),
        row("What Makes It Unique?", f.uniquenessFactor),
        row("Why Should Readers Care?", f.whyReadersCareFactor),
        row("What Inspired This Story?", f.inspiration),
      ].join(""))}

      ${section("Section 5 — Story Content Details", [
        row("Approximate Word Count", f.approximateWordCount),
        row("Current Status", f.currentStatus),
        row("Manuscript Completed?", f.manuscriptCompleted),
        row("Expected Total Word Count", f.expectedWordCount),
        row("Number of Chapters", f.numberOfChapters),
        row("Estimated Series Length", f.estimatedSeriesLength),
      ].join(""))}

      ${section("Section 6 — Main Characters", [
        row("Main Character Name", f.mainCharacterName),
        row("Main Character Description", f.mainCharacterDescription),
        row("Supporting Characters", f.supportingCharacters),
        row("Main Villain Description", f.villainDescription),
        row("Character Relationships", f.characterRelationships),
      ].join(""))}

      ${section("Section 7 — World Building", [
        row("Story Setting", f.storySetting),
        row("Time Period", f.timePeriod),
        row("Special World Details", f.specialWorldDetails),
        row("Magic / Technology System", f.magicTechSystem),
      ].join(""))}

      ${section("Section 8 — Rights & Ownership", [
        row("Is Original Work?", f.isOriginalWork ? "Yes — Confirmed" : "Not confirmed"),
        row("AI Assistance Used", f.aiAssistance),
        row("Previously Published?", f.previouslyPublished),
        row("Under Contract?", f.underContract),
        row("Owns All Rights?", f.ownsAllRights ? "Yes — Confirmed" : "Not confirmed"),
      ].join(""))}

      ${section("Section 9 — Publishing Interest", [
        row("Publishing Formats Interested In", f.publishingInterests),
        row("Willing to Work With Editors?", f.willingToWorkWithEditors),
        row("Willing to Revise?", f.willingToRevise),
      ].join(""))}

      ${section("Section 10 — Final Questions", [
        row("Why Nishant Creations?", f.whyNishantCreations),
        row("Future Writing Goals", f.futureGoals),
      ].join(""))}

    </div>

    <!-- Footer -->
    <div style="padding:24px 32px;background:#F5F5F3;border-top:1px solid #E5E4E0;text-align:center;">
      <p style="margin:0 0 4px 0;font-size:12px;color:#6B6B6B;font-family:sans-serif;">This is an automated submission email from Nishant Creations.</p>
      <p style="margin:0;font-size:12px;color:#6B6B6B;font-family:sans-serif;">Submission ID: <strong>${submissionId}</strong> · Received: ${timestamp}</p>
    </div>
  </div>
</body>
</html>`;
}

export async function sendSubmissionEmail(formData: SubmissionFormValues): Promise<string> {
  const submissionId = generateSubmissionId();
  const timestamp = formatTimestamp();

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

  const htmlBody = buildEmailHTML({ submissionId, timestamp, formData });

  await emailjs.send(
    serviceId,
    templateId,
    {
      submission_id: submissionId,
      timestamp: timestamp,
      author_name: formData.fullName,
      author_email: formData.email,
      story_title: formData.storyTitle,
      genre: formData.genre,
      story_type: formData.storyType,
      one_line_pitch: formData.oneLinePitch,
      html_body: htmlBody,
    },
    { publicKey }
  );

  return submissionId;
}
