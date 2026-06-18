import type { SubmissionFormData } from "./submissionSchema";

export function generateEmailHTML(data: SubmissionFormData, submissionId: string): string {
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  });

  const row = (label: string, value: string | boolean | string[] | undefined) => {
    if (value === undefined || value === null || value === "") return "";
    const display = Array.isArray(value) ? value.join(", ") : String(value);
    return `
      <tr>
        <td style="padding: 8px 12px; background:#f9f9f9; width:38%; font-size:12px; color:#555; font-weight:600; text-transform:uppercase; letter-spacing:0.05em; border-bottom:1px solid #eee; vertical-align:top;">${label}</td>
        <td style="padding: 8px 12px; font-size:13px; color:#111; border-bottom:1px solid #eee; vertical-align:top; white-space:pre-wrap;">${display}</td>
      </tr>`;
  };

  const section = (title: string, rows: string) => `
    <div style="margin-bottom:32px;">
      <h3 style="font-family:Georgia,serif; font-size:16px; color:#0D0D0D; margin:0 0 12px; padding:10px 12px; background:#0D0D0D; color:#fff; letter-spacing:0.06em; text-transform:uppercase; font-size:11px;">${title}</h3>
      <table style="width:100%; border-collapse:collapse; border:1px solid #eee;">
        ${rows}
      </table>
    </div>`;

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"/><title>Story Submission — Nishant Creations</title></head>
<body style="margin:0; padding:0; background:#f0f0f0; font-family:system-ui,sans-serif;">
  <div style="max-width:680px; margin:32px auto; background:#fff; border:1px solid #ddd;">

    <!-- Header -->
    <div style="background:#0D0D0D; padding:28px 32px;">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="width:32px;height:32px;background:#fff;display:flex;align-items:center;justify-content:center;">
          <span style="font-family:Georgia,serif;color:#0D0D0D;font-weight:bold;font-size:14px;">N</span>
        </div>
        <div>
          <p style="color:#fff;font-size:16px;font-family:Georgia,serif;margin:0;font-weight:600;">Nishant Creations</p>
          <p style="color:#999;font-size:11px;margin:2px 0 0;letter-spacing:0.1em;text-transform:uppercase;">Story Submission Portal</p>
        </div>
      </div>
    </div>

    <!-- Meta -->
    <div style="padding:20px 32px; background:#fafaf8; border-bottom:1px solid #eee; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <p style="margin:0; font-size:11px; color:#999; text-transform:uppercase; letter-spacing:0.08em;">Submission ID</p>
        <p style="margin:4px 0 0; font-size:13px; color:#0D0D0D; font-weight:600; font-family:monospace;">${submissionId}</p>
      </div>
      <div style="text-align:right;">
        <p style="margin:0; font-size:11px; color:#999; text-transform:uppercase; letter-spacing:0.08em;">Submitted On</p>
        <p style="margin:4px 0 0; font-size:13px; color:#0D0D0D;">${timestamp}</p>
      </div>
    </div>

    <!-- Body -->
    <div style="padding:32px;">

      ${section("Author Information", `
        ${row("Full Name", data.fullName)}
        ${row("Pen Name", data.penName)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("WhatsApp", data.whatsapp)}
        ${row("Country", data.country)}
        ${row("State / Province", data.state)}
        ${row("City", data.city)}
        ${row("Age", data.age)}
        ${row("Preferred Language", data.preferredLanguage)}
      `)}

      ${section("Author Background", `
        ${row("Published Before", data.publishedBefore)}
        ${row("No. of Books Published", data.numberOfBooksPublished)}
        ${row("Book Titles", data.bookTitles)}
        ${row("Publishing Method", data.publishingMethod)}
        ${row("Years of Experience", data.yearsOfExperience)}
        ${row("Writing Awards", data.writingAwards)}
        ${row("Currently Working On Other Books", data.currentlyWorkingOnOtherBooks)}
      `)}

      ${section("Story Information", `
        ${row("Story Title", data.storyTitle)}
        ${row("Subtitle", data.subtitle)}
        ${row("Series Name", data.seriesName)}
        ${row("Genre", data.genre)}
        ${row("Target Audience", data.targetAudience)}
        ${row("Story Type", data.storyType)}
        ${row("Manuscript Language", data.manuscriptLanguage)}
      `)}

      ${section("Story Pitch", `
        ${row("One-Line Pitch", data.oneLinePitch)}
        ${row("Short Pitch", data.shortPitch)}
        ${row("Detailed Synopsis", data.detailedSynopsis)}
        ${row("Why Is This Story Unique?", data.whyUnique)}
        ${row("Why Should Readers Care?", data.whyReadersCare)}
        ${row("What Inspired This Story?", data.inspiration)}
      `)}

      ${section("Story Content Details", `
        ${row("Approximate Word Count", data.approximateWordCount)}
        ${row("Current Status", data.currentStatus)}
        ${row("Manuscript Completed?", data.manuscriptCompleted)}
        ${row("Expected Total Word Count", data.expectedWordCount)}
        ${row("Number of Chapters", data.numberOfChapters)}
        ${row("Estimated Series Length", data.estimatedSeriesLength)}
      `)}

      ${section("Main Characters", `
        ${row("Main Character Name", data.mainCharacterName)}
        ${row("Main Character Description", data.mainCharacterDescription)}
        ${row("Supporting Characters", data.supportingCharacters)}
        ${row("Main Villain Description", data.mainVillainDescription)}
        ${row("Character Relationships", data.characterRelationships)}
      `)}

      ${section("World Building", `
        ${row("Story Setting", data.storySetting)}
        ${row("Time Period", data.timePeriod)}
        ${row("Special World Details", data.specialWorldDetails)}
        ${row("Magic / Technology System", data.magicTechnologySystem)}
      `)}

      ${section("Rights & Ownership", `
        ${row("Is Original Work?", data.isOriginalWork ? "Yes ✓" : "No")}
        ${row("AI Usage", data.aiUsage)}
        ${row("Published Before?", data.publishedBefore2)}
        ${row("Currently Under Contract?", data.currentlyUnderContract)}
        ${row("Owns All Rights?", data.ownsAllRights ? "Yes ✓" : "No")}
      `)}

      ${section("Publishing Interest", `
        ${row("Interested In", data.publishingInterests)}
        ${row("Willing to Work With Editors?", data.willingToWorkWithEditors)}
        ${row("Willing to Revise?", data.willingToRevise)}
      `)}

      ${section("Final Questions", `
        ${row("Why Nishant Creations?", data.whyNishantCreations)}
        ${row("Future Writing Goals", data.futureWritingGoals)}
      `)}

    </div>

    <!-- Footer -->
    <div style="padding:20px 32px; background:#0D0D0D; text-align:center;">
      <p style="margin:0; font-size:11px; color:#666; letter-spacing:0.06em; text-transform:uppercase;">
        Nishant Creations · Independent Publishing · nishantcreations.com
      </p>
    </div>
  </div>
</body>
</html>`;
}
