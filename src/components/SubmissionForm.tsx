"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import emailjs from "emailjs-com";
import { submissionSchema, type SubmissionFormData } from "@/lib/submissionSchema";
import { generateEmailHTML } from "@/lib/emailTemplate";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

function generateSubmissionId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `NC-${timestamp}-${random}`;
}

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, required, error, children }: FieldProps) {
  return (
    <div>
      <label className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

interface SectionProps {
  number: string;
  title: string;
  children: React.ReactNode;
  first?: boolean;
}

function Section({ number, title, children, first }: SectionProps) {
  return (
    <div className={first ? "pt-2" : "form-section"}>
      <div className="flex items-center gap-4 mb-8">
        <div className="w-8 h-8 bg-ink flex items-center justify-center flex-shrink-0">
          <span className="text-white font-sans text-xs font-medium">{number}</span>
        </div>
        <h2 className="font-serif text-xl text-ink font-medium">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
    </div>
  );
}

function FullWidth({ children }: { children: React.ReactNode }) {
  return <div className="md:col-span-2">{children}</div>;
}

const RadioGroup = ({
  options,
  value,
  onChange,
  error,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) => (
  <div>
    <div className="flex flex-wrap gap-3 mt-1">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`flex items-center gap-2.5 px-4 py-2.5 border cursor-pointer transition-colors duration-150 ${
            value === opt.value
              ? "border-ink bg-ink text-white"
              : "border-rule bg-white text-ink-muted hover:border-ink-muted"
          }`}
        >
          <input
            type="radio"
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="sr-only"
          />
          <span className="text-sm font-sans">{opt.label}</span>
        </label>
      ))}
    </div>
    {error && <p className="error-text mt-1">{error}</p>}
  </div>
);

const CheckboxGroup = ({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
}) => (
  <div className="flex flex-wrap gap-3 mt-1">
    {options.map((opt) => {
      const checked = value.includes(opt);
      return (
        <label
          key={opt}
          className={`flex items-center gap-2.5 px-4 py-2.5 border cursor-pointer transition-colors duration-150 ${
            checked
              ? "border-ink bg-ink text-white"
              : "border-rule bg-white text-ink-muted hover:border-ink-muted"
          }`}
        >
          <input
            type="checkbox"
            checked={checked}
            onChange={() => {
              if (checked) onChange(value.filter((v) => v !== opt));
              else onChange([...value, opt]);
            }}
            className="sr-only"
          />
          <span className="text-sm font-sans">{opt}</span>
        </label>
      );
    })}
  </div>
);

export function SubmissionForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      publishedBefore: undefined,
      publishingMethod: undefined,
      manuscriptCompleted: undefined,
      aiUsage: undefined,
      publishedBefore2: undefined,
      currentlyUnderContract: undefined,
      willingToWorkWithEditors: undefined,
      willingToRevise: undefined,
      isOriginalWork: false,
      ownsAllRights: false,
      publishingInterests: [],
    },
  });

  const publishedBefore = watch("publishedBefore");

  const onSubmit = async (data: SubmissionFormData): Promise<void> => {
    setLoading(true);
    setSubmitError("");

    const submissionId = generateSubmissionId();
    const emailHTML = generateEmailHTML(data, submissionId);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          submission_id: submissionId,
          author_name: data.fullName,
          author_email: data.email,
          story_title: data.storyTitle,
          genre: data.genre,
          one_line_pitch: data.oneLinePitch,
          email_html: emailHTML,
          to_email: "entrocomedy@gmail.com",
          reply_to: data.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      router.push("/submit/success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setSubmitError(
        "There was an error sending your submission. Please try again or contact us directly."
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Section 1 */}
      <Section number="01" title="Author Information" first>
        <Field label="Full Name" required error={errors.fullName?.message}>
          <input
            {...register("fullName")}
            className="form-input"
            placeholder="Your full legal name"
          />
        </Field>

        <Field label="Pen Name / Author Name" error={errors.penName?.message}>
          <input
            {...register("penName")}
            className="form-input"
            placeholder="Name you'd like to publish under"
          />
        </Field>

        <Field label="Email Address" required error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            className="form-input"
            placeholder="your@email.com"
          />
        </Field>

        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            {...register("phone")}
            className="form-input"
            placeholder="+91 00000 00000"
          />
        </Field>

        <Field label="WhatsApp Number" error={errors.whatsapp?.message}>
          <input
            {...register("whatsapp")}
            className="form-input"
            placeholder="+91 00000 00000"
          />
        </Field>

        <Field label="Country" required error={errors.country?.message}>
          <input
            {...register("country")}
            className="form-input"
            placeholder="India"
          />
        </Field>

        <Field label="State / Province" error={errors.state?.message}>
          <input {...register("state")} className="form-input" placeholder="Haryana" />
        </Field>

        <Field label="City" error={errors.city?.message}>
          <input {...register("city")} className="form-input" placeholder="Gurugram" />
        </Field>

        <Field label="Age" error={errors.age?.message}>
          <input {...register("age")} className="form-input" placeholder="25" type="number" min="13" />
        </Field>

        <Field label="Preferred Language" required error={errors.preferredLanguage?.message}>
          <input
            {...register("preferredLanguage")}
            className="form-input"
            placeholder="English, Hindi, etc."
          />
        </Field>
      </Section>

      {/* Section 2 */}
      <Section number="02" title="Author Background">
        <FullWidth>
          <Field label="Have you published a book before?" required error={errors.publishedBefore?.message}>
            <Controller
              name="publishedBefore"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.publishedBefore?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        {publishedBefore === "yes" && (
          <>
            <Field label="Number of Books Published" error={errors.numberOfBooksPublished?.message}>
              <input {...register("numberOfBooksPublished")} className="form-input" placeholder="3" type="number" />
            </Field>

            <Field label="Book Titles" error={errors.bookTitles?.message}>
              <input {...register("bookTitles")} className="form-input" placeholder="Title 1, Title 2..." />
            </Field>

            <FullWidth>
              <Field label="Publishing Method" error={errors.publishingMethod?.message}>
                <Controller
                  name="publishingMethod"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup
                      options={[
                        { value: "traditional", label: "Traditional" },
                        { value: "self-published", label: "Self-Published" },
                        { value: "both", label: "Both" },
                      ]}
                      value={field.value || ""}
                      onChange={field.onChange}
                    />
                  )}
                />
              </Field>
            </FullWidth>
          </>
        )}

        <Field label="Years of Writing Experience" error={errors.yearsOfExperience?.message}>
          <input {...register("yearsOfExperience")} className="form-input" placeholder="5 years" />
        </Field>

        <Field label="Have you won any writing awards?" error={errors.writingAwards?.message}>
          <input {...register("writingAwards")} className="form-input" placeholder="Award name, year..." />
        </Field>

        <FullWidth>
          <Field label="Are you currently working on other books?" error={errors.currentlyWorkingOnOtherBooks?.message}>
            <input {...register("currentlyWorkingOnOtherBooks")} className="form-input" placeholder="Brief description..." />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 3 */}
      <Section number="03" title="Story Information">
        <Field label="Story Title" required error={errors.storyTitle?.message}>
          <input {...register("storyTitle")} className="form-input" placeholder="The Title of Your Story" />
        </Field>

        <Field label="Subtitle" error={errors.subtitle?.message}>
          <input {...register("subtitle")} className="form-input" placeholder="Optional subtitle" />
        </Field>

        <Field label="Series Name" error={errors.seriesName?.message}>
          <input {...register("seriesName")} className="form-input" placeholder="If part of a series" />
        </Field>

        <Field label="Genre" required error={errors.genre?.message}>
          <select {...register("genre")} className="form-select">
            <option value="">Select genre</option>
            {["Romance", "Fantasy", "Horror", "Thriller", "Mystery", "Adventure", "Historical Fiction", "Science Fiction", "Young Adult", "Literary Fiction", "Drama", "Action", "Comedy", "Other"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </Field>

        <Field label="Target Audience" required error={errors.targetAudience?.message}>
          <select {...register("targetAudience")} className="form-select">
            <option value="">Select audience</option>
            {["Children", "Middle Grade", "Young Adult", "Adult", "All Ages"].map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </Field>

        <Field label="Story Type" required error={errors.storyType?.message}>
          <select {...register("storyType")} className="form-select">
            <option value="">Select type</option>
            {["Story Idea", "Short Story", "Novella", "Novel", "Book Series"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>

        <Field label="Language of Manuscript" required error={errors.manuscriptLanguage?.message}>
          <input {...register("manuscriptLanguage")} className="form-input" placeholder="English" />
        </Field>
      </Section>

      {/* Section 4 */}
      <Section number="04" title="Story Pitch">
        <FullWidth>
          <Field label="One-Line Pitch" required error={errors.oneLinePitch?.message}>
            <input
              {...register("oneLinePitch")}
              className="form-input"
              placeholder="A single compelling sentence that captures your story's essence"
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Short Pitch (100–300 words)" error={errors.shortPitch?.message}>
            <textarea
              {...register("shortPitch")}
              className="form-textarea"
              rows={5}
              placeholder="A concise pitch that summarises your story for a potential publisher or reader..."
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Detailed Synopsis" required error={errors.detailedSynopsis?.message}>
            <textarea
              {...register("detailedSynopsis")}
              className="form-textarea"
              rows={7}
              placeholder="A full synopsis including beginning, middle, and end of the story..."
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Why Is Your Story Unique?" required error={errors.whyUnique?.message}>
            <textarea
              {...register("whyUnique")}
              className="form-textarea"
              rows={4}
              placeholder="What makes your story stand apart from others in its genre?"
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Why Should Readers Care About This Story?" required error={errors.whyReadersCare?.message}>
            <textarea
              {...register("whyReadersCare")}
              className="form-textarea"
              rows={4}
              placeholder="What emotional, thematic, or cultural value does this story offer readers?"
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="What Inspired This Story?" error={errors.inspiration?.message}>
            <textarea
              {...register("inspiration")}
              className="form-textarea"
              rows={3}
              placeholder="A personal experience, a dream, a news story, a question that wouldn't leave you..."
            />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 5 */}
      <Section number="05" title="Story Content Details">
        <Field label="Approximate Word Count" error={errors.approximateWordCount?.message}>
          <input {...register("approximateWordCount")} className="form-input" placeholder="65,000 words" />
        </Field>

        <Field label="Current Status" required error={errors.currentStatus?.message}>
          <select {...register("currentStatus")} className="form-select">
            <option value="">Select status</option>
            {["Idea Only", "Outline Complete", "First Draft", "Second Draft", "Final Draft", "Published Previously"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>

        <FullWidth>
          <Field label="Is Manuscript Completed?" required error={errors.manuscriptCompleted?.message}>
            <Controller
              name="manuscriptCompleted"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.manuscriptCompleted?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        <Field label="Expected Total Word Count" error={errors.expectedWordCount?.message}>
          <input {...register("expectedWordCount")} className="form-input" placeholder="80,000 words" />
        </Field>

        <Field label="Number of Chapters" error={errors.numberOfChapters?.message}>
          <input {...register("numberOfChapters")} className="form-input" placeholder="24 chapters" />
        </Field>

        <Field label="Estimated Series Length" error={errors.estimatedSeriesLength?.message}>
          <input {...register("estimatedSeriesLength")} className="form-input" placeholder="3 books" />
        </Field>
      </Section>

      {/* Section 6 */}
      <Section number="06" title="Main Characters">
        <Field label="Main Character Name" error={errors.mainCharacterName?.message}>
          <input {...register("mainCharacterName")} className="form-input" placeholder="Name of your protagonist" />
        </Field>

        <Field label="Supporting Characters" error={errors.supportingCharacters?.message}>
          <input {...register("supportingCharacters")} className="form-input" placeholder="Brief list of key supporting characters" />
        </Field>

        <FullWidth>
          <Field label="Main Character Description" error={errors.mainCharacterDescription?.message}>
            <textarea {...register("mainCharacterDescription")} className="form-textarea" rows={3} placeholder="Background, personality, motivations, arc..." />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Main Villain / Antagonist Description" error={errors.mainVillainDescription?.message}>
            <textarea {...register("mainVillainDescription")} className="form-textarea" rows={3} placeholder="Who or what opposes the protagonist? Their motivations..." />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Character Relationships" error={errors.characterRelationships?.message}>
            <textarea {...register("characterRelationships")} className="form-textarea" rows={3} placeholder="Key relationships between characters that drive the story..." />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 7 */}
      <Section number="07" title="World Building">
        <Field label="Story Setting" error={errors.storySetting?.message}>
          <input {...register("storySetting")} className="form-input" placeholder="City, country, planet, world name..." />
        </Field>

        <Field label="Time Period" required={false} error={errors.timePeriod?.message}>
          <select {...register("timePeriod")} className="form-select">
            <option value="">Select time period</option>
            {["Past", "Present", "Future", "Alternate World"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>

        <FullWidth>
          <Field label="Special World Details" error={errors.specialWorldDetails?.message}>
            <textarea {...register("specialWorldDetails")} className="form-textarea" rows={3} placeholder="Unique aspects of your story world that readers need to understand..." />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Magic System / Technology System" error={errors.magicTechnologySystem?.message}>
            <textarea {...register("magicTechnologySystem")} className="form-textarea" rows={3} placeholder="How does magic or unique technology work in your world?" />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 8 */}
      <Section number="08" title="Rights & Ownership">
        <FullWidth>
          <div className="bg-amber-50 border border-amber-200 px-4 py-3 mb-2">
            <p className="text-xs text-amber-800 font-sans">All fields in this section are required.</p>
          </div>
        </FullWidth>

        <FullWidth>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              {...register("isOriginalWork")}
              className="mt-0.5 w-4 h-4 border-rule accent-ink cursor-pointer"
            />
            <div>
              <span className="text-sm font-sans text-ink group-hover:text-ink-muted transition-colors">
                This is my original, unplagiarised work, written by me.
              </span>
              {errors.isOriginalWork && (
                <p className="error-text">{errors.isOriginalWork.message}</p>
              )}
            </div>
          </label>
        </FullWidth>

        <FullWidth>
          <Field label="Have you used AI to generate any portion of this story?" required error={errors.aiUsage?.message}>
            <Controller
              name="aiUsage"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[
                    { value: "no", label: "No" },
                    { value: "small", label: "Small Assistance" },
                    { value: "significant", label: "Significant Assistance" },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.aiUsage?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Has this story been published before?" required error={errors.publishedBefore2?.message}>
            <Controller
              name="publishedBefore2"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[
                    { value: "no", label: "No" },
                    { value: "yes-self", label: "Yes (Self-Published)" },
                    { value: "yes-traditional", label: "Yes (Traditional)" },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.publishedBefore2?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Is this story currently under contract with any publisher?" required error={errors.currentlyUnderContract?.message}>
            <Controller
              name="currentlyUnderContract"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.currentlyUnderContract?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              {...register("ownsAllRights")}
              className="mt-0.5 w-4 h-4 border-rule accent-ink cursor-pointer"
            />
            <div>
              <span className="text-sm font-sans text-ink group-hover:text-ink-muted transition-colors">
                I own all rights to this work and I am authorised to submit it for publishing consideration.
              </span>
              {errors.ownsAllRights && (
                <p className="error-text">{errors.ownsAllRights.message}</p>
              )}
            </div>
          </label>
        </FullWidth>
      </Section>

      {/* Section 9 */}
      <Section number="09" title="Publishing Interest">
        <FullWidth>
          <Field label="Interested In (select all that apply)">
            <Controller
              name="publishingInterests"
              control={control}
              render={({ field }) => (
                <CheckboxGroup
                  options={["eBook Publishing", "Paperback Publishing", "Hardcover Publishing", "Audiobook Publishing"]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Are you willing to work with editors?" required error={errors.willingToWorkWithEditors?.message}>
            <Controller
              name="willingToWorkWithEditors"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.willingToWorkWithEditors?.message}
                />
              )}
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="Are you willing to revise the manuscript if requested?" required error={errors.willingToRevise?.message}>
            <Controller
              name="willingToRevise"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.willingToRevise?.message}
                />
              )}
            />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 10 */}
      <Section number="10" title="Final Questions">
        <FullWidth>
          <Field label="Why do you want your book published through Nishant Creations?" required error={errors.whyNishantCreations?.message}>
            <textarea
              {...register("whyNishantCreations")}
              className="form-textarea"
              rows={5}
              placeholder="Tell us why you chose us and what this opportunity means to you..."
            />
          </Field>
        </FullWidth>

        <FullWidth>
          <Field label="What are your future writing goals?" required error={errors.futureWritingGoals?.message}>
            <textarea
              {...register("futureWritingGoals")}
              className="form-textarea"
              rows={4}
              placeholder="Where do you see yourself as a writer in the next 3–5 years?"
            />
          </Field>
        </FullWidth>
      </Section>

      {/* Error message */}
      {submitError && (
        <div className="mt-8 border border-red-200 bg-red-50 px-5 py-4">
          <p className="text-sm text-red-700 font-sans">{submitError}</p>
        </div>
      )}

      {/* Submit */}
      <div className="mt-12 pt-8 border-t border-rule">
        <p className="text-xs text-ink-muted font-sans mb-6 leading-relaxed max-w-lg">
          By submitting this form, you confirm that all information provided is accurate and truthful. Nishant Creations will only contact you if your submission is shortlisted.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary py-4 px-10 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
        >
          {loading ? (
            <span className="flex items-center gap-3">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending Submission…
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Submit Story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
