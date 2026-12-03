"use client";

import { cloneElement, isValidElement, useEffect, useId, useRef, useState } from "react";
import { useForm, Controller, type UseFormRegisterReturn } from "react-hook-form";
import type { z } from "zod/v3";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { submitManuscript } from "@/app/account/requests/actions";
import { submissionSchema, type SubmissionFormData } from "@/lib/submissionSchema";

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, required, error, children }: FieldProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  const caption = <>{label} {required && <span aria-hidden="true" className="text-accent">*</span>}</>;
  const message = error && <p className="error-text" id={errorId}>{error}</p>;

  if (isValidElement<React.HTMLAttributes<HTMLElement>>(children) && typeof children.type === "string") {
    return (
      <div className="min-w-0">
        <label className="form-label" htmlFor={id}>{caption}</label>
        {cloneElement(children, { id, "aria-required": required, "aria-invalid": Boolean(error), "aria-describedby": errorId })}
        {message}
      </div>
    );
  }

  return (
    <fieldset className="min-w-0" aria-describedby={errorId}>
      <legend className="form-label">{caption}</legend>
      {children}
      {message}
    </fieldset>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
  first?: boolean;
}

function Section({ title, children, first }: SectionProps) {
  return (
    <div className={first ? "pt-2" : "border-t border-rule dark:border-night-rule pt-10 mt-10"}>
      <h2 className="mb-6 text-2xl font-semibold">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
    </div>
  );
}

function FullWidth({ children }: { children: React.ReactNode }) {
  return <div className="md:col-span-2">{children}</div>;
}

function RadioGroup({
  registration,
  options,
}: {
  registration: UseFormRegisterReturn;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="mt-1 flex flex-wrap gap-3">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-rule px-4 py-2.5 text-sm text-ink-muted focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent has-[:checked]:border-accent has-[:checked]:bg-paper-soft has-[:checked]:text-accent dark:border-night-rule dark:text-night-muted dark:has-[:checked]:bg-night-soft dark:has-[:checked]:text-accent"
        >
          <input {...registration} type="radio" value={option.value} className="h-4 w-4 shrink-0 accent-accent" />
          {option.label}
        </label>
      ))}
    </div>
  );
}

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
          className={`flex items-center gap-2.5 min-h-11 px-4 py-2.5 rounded-full border cursor-pointer transition-colors duration-150 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${
            checked
              ? "border-accent bg-paper-soft text-accent dark:bg-night-soft"
              : "border-rule dark:border-night-rule bg-white dark:bg-night-surface text-ink-muted dark:text-night-muted hover:border-ink-muted dark:hover:border-night-muted"
          }`}
        >
          <input
            type="checkbox"
            checked={checked}
            onChange={() => {
              if (checked) onChange(value.filter((v) => v !== opt));
              else onChange([...value, opt]);
            }}
            className="h-4 w-4 shrink-0 accent-accent"
          />
          <span className="text-sm font-sans">{opt}</span>
        </label>
      );
    })}
  </div>
);

export function SubmissionForm({ author }: { author: { name: string; email: string } }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [loading, setLoading] = useState(false);
  const operation = useRef<string | null>(null);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<z.input<typeof submissionSchema>, unknown, SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
    defaultValues: {
      fullName: author.name,
      email: author.email,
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
    try {
      operation.current ??= crypto.randomUUID();
      const result = await submitManuscript(data, operation.current);
      if (!result.id) {
        setSubmitError(result.error || "Your submission couldn’t be saved. Try again.");
        return;
      }
      router.push(`/account/requests/manuscripts/${result.id}?received=1`);
    } catch {
      setSubmitError("Your submission couldn’t be saved. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate>

      {/* Section 1 */}
      <Section title="Author Information" first>
        <Field label="Full Name" required error={errors.fullName?.message}>
          <input {...register("fullName")} className="form-input" placeholder="Your full legal name" />
        </Field>
        <Field label="Pen Name / Author Name" error={errors.penName?.message}>
          <input {...register("penName")} className="form-input" placeholder="Name you'd like to publish under" />
        </Field>
        <Field label="Email Address" required error={errors.email?.message}>
          <input {...register("email")} type="email" className="form-input" placeholder="your@email.com" />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input {...register("phone")} className="form-input" placeholder="+91 00000 00000" />
        </Field>
        <Field label="WhatsApp Number" error={errors.whatsapp?.message}>
          <input {...register("whatsapp")} className="form-input" placeholder="+91 00000 00000" />
        </Field>
        <Field label="Country" required error={errors.country?.message}>
          <input {...register("country")} className="form-input" placeholder="India" />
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
          <input {...register("preferredLanguage")} className="form-input" placeholder="English, Hindi, etc." />
        </Field>
      </Section>

      {/* Section 2 */}
      <Section title="Author Background">
        <FullWidth>
          <Field label="Have you published a book before?" required error={errors.publishedBefore?.message}>
            <RadioGroup
              registration={register("publishedBefore")}
              options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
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
                <RadioGroup
                  registration={register("publishingMethod")}
                  options={[
                    { value: "traditional", label: "Traditional" },
                    { value: "self-published", label: "Self-Published" },
                    { value: "both", label: "Both" },
                  ]}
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
      <Section title="Story Information">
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
            {["Romance","Fantasy","Horror","Thriller","Mystery","Adventure","Historical Fiction","Science Fiction","Young Adult","Literary Fiction","Drama","Action","Comedy","Other"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field label="Target Audience" required error={errors.targetAudience?.message}>
          <select {...register("targetAudience")} className="form-select">
            <option value="">Select audience</option>
            {["Children","Middle Grade","Young Adult","Adult","All Ages"].map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </Field>
        <Field label="Story Type" required error={errors.storyType?.message}>
          <select {...register("storyType")} className="form-select">
            <option value="">Select type</option>
            {["Story Idea","Short Story","Novella","Novel","Book Series"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Language of Manuscript" required error={errors.manuscriptLanguage?.message}>
          <input {...register("manuscriptLanguage")} className="form-input" placeholder="English" />
        </Field>
      </Section>

      {/* Section 4 */}
      <Section title="Story Pitch">
        <FullWidth>
          <Field label="One-Line Pitch" required error={errors.oneLinePitch?.message}>
            <input {...register("oneLinePitch")} className="form-input" placeholder="A single compelling sentence that captures your story's essence" />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Short Pitch (100–300 words)" error={errors.shortPitch?.message}>
            <textarea {...register("shortPitch")} className="form-textarea" rows={5} placeholder="A concise pitch that summarises your story..." />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Detailed Synopsis" required error={errors.detailedSynopsis?.message}>
            <textarea {...register("detailedSynopsis")} className="form-textarea" rows={7} placeholder="A full synopsis including beginning, middle, and end..." />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Why Is Your Story Unique?" required error={errors.whyUnique?.message}>
            <textarea {...register("whyUnique")} className="form-textarea" rows={4} placeholder="What makes your story stand apart from others in its genre?" />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Why Should Readers Care About This Story?" required error={errors.whyReadersCare?.message}>
            <textarea {...register("whyReadersCare")} className="form-textarea" rows={4} placeholder="What emotional, thematic, or cultural value does this story offer?" />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="What Inspired This Story?" error={errors.inspiration?.message}>
            <textarea {...register("inspiration")} className="form-textarea" rows={3} placeholder="A personal experience, a dream, a question that would not leave you..." />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 5 */}
      <Section title="Story Content Details">
        <Field label="Approximate Word Count" error={errors.approximateWordCount?.message}>
          <input {...register("approximateWordCount")} className="form-input" placeholder="65,000 words" />
        </Field>
        <Field label="Current Status" required error={errors.currentStatus?.message}>
          <select {...register("currentStatus")} className="form-select">
            <option value="">Select status</option>
            {["Idea Only","Outline Complete","First Draft","Second Draft","Final Draft","Published Previously"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>
        <FullWidth>
          <Field label="Is Manuscript Completed?" required error={errors.manuscriptCompleted?.message}>
            <RadioGroup
              registration={register("manuscriptCompleted")}
              options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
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
      <Section title="Main Characters">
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
      <Section title="World Building">
        <Field label="Story Setting" error={errors.storySetting?.message}>
          <input {...register("storySetting")} className="form-input" placeholder="City, country, planet, world name..." />
        </Field>
        <Field label="Time Period" error={errors.timePeriod?.message}>
          <select {...register("timePeriod")} className="form-select">
            <option value="">Select time period</option>
            {["Past","Present","Future","Alternate World"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <FullWidth>
          <Field label="Special World Details" error={errors.specialWorldDetails?.message}>
            <textarea {...register("specialWorldDetails")} className="form-textarea" rows={3} placeholder="Unique aspects of your story world..." />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Magic System / Technology System" error={errors.magicTechnologySystem?.message}>
            <textarea {...register("magicTechnologySystem")} className="form-textarea" rows={3} placeholder="How does magic or unique technology work in your world?" />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 8 */}
      <Section title="Rights & Ownership">
        <FullWidth>
          <div className="bg-amber-50 dark:bg-[#1A1400] border border-amber-200 dark:border-[#3D2E00] px-4 py-3 mb-2">
            <p className="text-xs text-amber-800 dark:text-amber-400 font-sans">All fields in this section are required.</p>
          </div>
        </FullWidth>
        <FullWidth>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input type="checkbox" {...register("isOriginalWork")} className="mt-0.5 w-4 h-4 accent-accent cursor-pointer" />
            <div>
              <span className="text-sm font-sans text-ink dark:text-night-text group-hover:text-ink-muted dark:group-hover:text-night-muted transition-colors">
                This is my original, unplagiarised work, written by me.
              </span>
              {errors.isOriginalWork && <p className="error-text">{errors.isOriginalWork.message}</p>}
            </div>
          </label>
        </FullWidth>
        <FullWidth>
          <Field label="Have you used AI to generate any portion of this story?" required error={errors.aiUsage?.message}>
            <RadioGroup
              registration={register("aiUsage")}
              options={[
                { value: "no", label: "No" },
                { value: "small", label: "Small Assistance" },
                { value: "significant", label: "Significant Assistance" },
              ]}
            />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Has this story been published before?" required error={errors.publishedBefore2?.message}>
            <RadioGroup
              registration={register("publishedBefore2")}
              options={[
                { value: "no", label: "No" },
                { value: "yes-self", label: "Yes (Self-Published)" },
                { value: "yes-traditional", label: "Yes (Traditional)" },
              ]}
            />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Is this story currently under contract with any publisher?" required error={errors.currentlyUnderContract?.message}>
            <RadioGroup
              registration={register("currentlyUnderContract")}
              options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
            />
          </Field>
        </FullWidth>
        <FullWidth>
          <label className="flex items-start gap-3 cursor-pointer group">
            <input type="checkbox" {...register("ownsAllRights")} className="mt-0.5 w-4 h-4 accent-accent cursor-pointer" />
            <div>
              <span className="text-sm font-sans text-ink dark:text-night-text group-hover:text-ink-muted dark:group-hover:text-night-muted transition-colors">
                I own all rights to this work and I am authorised to submit it for publishing consideration.
              </span>
              {errors.ownsAllRights && <p className="error-text">{errors.ownsAllRights.message}</p>}
            </div>
          </label>
        </FullWidth>
      </Section>

      {/* Section 9 */}
      <Section title="Publishing Interest">
        <FullWidth>
          <Field label="Interested In (select all that apply)">
            <Controller
              name="publishingInterests"
              control={control}
              render={({ field }) => (
                <CheckboxGroup
                  options={["eBook Publishing","Paperback Publishing","Hardcover Publishing","Audiobook Publishing"]}
                  value={field.value || []}
                  onChange={field.onChange}
                />
              )}
            />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Are you willing to work with editors?" required error={errors.willingToWorkWithEditors?.message}>
            <RadioGroup
              registration={register("willingToWorkWithEditors")}
              options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
            />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="Are you willing to revise the manuscript if requested?" required error={errors.willingToRevise?.message}>
            <RadioGroup
              registration={register("willingToRevise")}
              options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]}
            />
          </Field>
        </FullWidth>
      </Section>

      {/* Section 10 */}
      <Section title="Final Questions">
        <FullWidth>
          <Field label="Why do you want your book published through Nishant Creations?" required error={errors.whyNishantCreations?.message}>
            <textarea {...register("whyNishantCreations")} className="form-textarea" rows={5} placeholder="Tell us why you chose us and what this opportunity means to you..." />
          </Field>
        </FullWidth>
        <FullWidth>
          <Field label="What are your future writing goals?" required error={errors.futureWritingGoals?.message}>
            <textarea {...register("futureWritingGoals")} className="form-textarea" rows={4} placeholder="Where do you see yourself as a writer in the next 3 to 5 years?" />
          </Field>
        </FullWidth>
      </Section>

      {/* Error */}
      {submitError && (
        <div className="mt-8 border border-red-200 dark:border-red-900 bg-red-50 dark:bg-[#1A0000] px-5 py-4">
          <p role="alert" className="text-sm text-red-700 dark:text-red-400 font-sans">{submitError}</p>
        </div>
      )}

      {/* Submit */}
      <div className="mt-12 pt-8 border-t border-rule dark:border-night-rule">
        <p className="text-xs text-ink-muted dark:text-night-muted font-sans mb-6 leading-relaxed max-w-lg">
          By submitting this form, you confirm that all information provided is accurate and truthful. Review updates and replies appear in your account.
        </p>
        <button
          type="submit"
          disabled={loading || !ready}
          className="btn-primary py-4 px-10 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
        >
          {loading ? (
            <span className="flex items-center gap-3">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending Submission...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Submit Story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </button>
      </div>
    </form>
  );
}