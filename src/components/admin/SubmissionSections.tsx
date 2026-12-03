import type { SubmissionFormData } from "@/lib/submissionSchema";

const groups: { title: string; open?: boolean; keys: (keyof SubmissionFormData)[] }[] = [
  { title: "Pitch & synopsis", open: true, keys: ["oneLinePitch", "shortPitch", "detailedSynopsis", "whyUnique", "whyReadersCare", "inspiration"] },
  { title: "Author", keys: ["fullName", "penName", "email", "phone", "whatsapp", "country", "state", "city", "age", "preferredLanguage"] },
  { title: "Publishing experience", keys: ["publishedBefore", "numberOfBooksPublished", "bookTitles", "publishingMethod", "yearsOfExperience", "writingAwards", "currentlyWorkingOnOtherBooks"] },
  { title: "Story details", keys: ["storyTitle", "subtitle", "seriesName", "genre", "targetAudience", "storyType", "manuscriptLanguage"] },
  { title: "Manuscript progress", keys: ["currentStatus", "manuscriptCompleted", "approximateWordCount", "expectedWordCount", "numberOfChapters", "estimatedSeriesLength"] },
  { title: "Characters", keys: ["mainCharacterName", "mainCharacterDescription", "supportingCharacters", "mainVillainDescription", "characterRelationships"] },
  { title: "World & setting", keys: ["storySetting", "timePeriod", "specialWorldDetails", "magicTechnologySystem"] },
  { title: "Rights & declarations", keys: ["isOriginalWork", "ownsAllRights", "aiUsage", "publishedBefore2", "currentlyUnderContract"] },
  { title: "Preferences & motivation", keys: ["publishingInterests", "willingToWorkWithEditors", "willingToRevise", "whyNishantCreations", "futureWritingGoals"] },
];

const labels: Partial<Record<keyof SubmissionFormData, string>> = {
  oneLinePitch: "One-line pitch", shortPitch: "Short pitch", detailedSynopsis: "Detailed synopsis",
  whyUnique: "What makes it unique", whyReadersCare: "Why readers will care", fullName: "Full name",
  penName: "Pen name", publishedBefore: "Published before", publishedBefore2: "Previously published this story",
  isOriginalWork: "Original work", ownsAllRights: "Owns all rights", aiUsage: "AI usage",
  currentlyUnderContract: "Under contract", willingToWorkWithEditors: "Works with editors",
  willingToRevise: "Willing to revise", whyNishantCreations: "Why Nishant Creations",
  futureWritingGoals: "Future writing goals", manuscriptCompleted: "Manuscript completed",
};

function label(key: string) {
  return labels[key as keyof SubmissionFormData] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function show(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Yes" : "No";
  const text = String(value);
  return /^[a-z-]+$/.test(text) ? text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, " ") : text;
}

export function SubmissionSections({ data }: { data: SubmissionFormData }) {
  return (
    <div className="grid gap-3">
      {groups.map((group) => {
        const rows = group.keys
          .map((key) => [key, data[key]] as const)
          .filter(([, v]) => v !== undefined && v !== "" && (!Array.isArray(v) || v.length > 0));
        if (rows.length === 0) return null;
        return (
          <details key={group.title} className="accordion" open={group.open}>
            <summary><span>{group.title}</span><small>{rows.length} fields</small></summary>
            <dl>
              {rows.map(([key, value]) => (
                <div key={key} className={String(value).length > 80 ? "sm:col-span-2" : undefined}><dt>{label(key)}</dt><dd>{show(value)}</dd></div>
              ))}
            </dl>
          </details>
        );
      })}
    </div>
  );
}
