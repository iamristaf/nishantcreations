"use client";

import { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import type { z } from "zod/v3";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import emailjs from "emailjs-com";
import { abcwSubmissionSchema, type ABCWSubmissionFormData } from "@/lib/abcwSubmissionSchema";
import { generateABCWEmailHTML } from "@/lib/abcwEmailTemplate";
import { uploadToCloudinary, validateManuscriptFile } from "@/lib/cloudinary";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

const CATEGORIES = ["Novel", "Poem", "Book", "Short Story"];

function generateEntryId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ABCW-${timestamp}-${random}`;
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
              ? "border-ink bg-ink text-white dark:border-night-text dark:bg-night-text dark:text-ink"
              : "border-rule dark:border-night-rule bg-white dark:bg-night-surface text-ink-muted dark:text-night-muted hover:border-ink-muted dark:hover:border-night-muted"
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

function UploadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
    </svg>
  );
}

function FileCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15l2 2 4-4" />
    </svg>
  );
}

export function ABCWSubmissionForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadError, setUploadError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<z.input<typeof abcwSubmissionSchema>, unknown, ABCWSubmissionFormData>({
    resolver: zodResolver(abcwSubmissionSchema),
    defaultValues: {
      isOriginalWork: false,
      agreesToRules: false,
      aiUsage: undefined,
      prizePreference: undefined,
      fileUrl: "",
      fileName: "",
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateManuscriptFile(file);
    if (validationError) {
      setUploadError(validationError);
      setUploadState("error");
      return;
    }

    setUploadState("uploading");
    setUploadError("");

    try {
      const result = await uploadToCloudinary(file);
      setValue("fileUrl", result.url, { shouldValidate: true });
      setValue("fileName", result.fileName);
      setUploadedFileName(result.fileName);
      setUploadState("done");
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError(
        err instanceof Error ? err.message : "Upload failed. Please try again."
      );
      setUploadState("error");
    }
  };

  const onSubmit = async (data: ABCWSubmissionFormData): Promise<void> => {
    setLoading(true);
    setSubmitError("");

    const entryId = generateEntryId();
    const emailHTML = generateABCWEmailHTML(data, entryId);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          submission_id: entryId,
          author_name: data.fullName,
          author_email: data.email,
          story_title: data.entryTitle,
          genre: data.category,
          one_line_pitch: data.logline,
          email_html: emailHTML,
          to_email: "nishanttcreations@gmail.com",
          reply_to: data.email,
        },
        EMAILJS_PUBLIC_KEY
      );

      router.push("/contests/abcw/submit/success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setSubmitError(
        "There was an error sending your entry. Please try again or contact us directly."
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>

      {/* Entrant Information */}
      <div className="pt-2">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-ink dark:bg-night-text flex items-center justify-center flex-shrink-0">
            <span className="text-white dark:text-ink font-sans text-xs font-medium">01</span>
          </div>
          <h2 className="font-sans text-xl text-ink dark:text-night-text font-medium">Entrant Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Full Name" required error={errors.fullName?.message}>
            <input {...register("fullName")} className="form-input" placeholder="Your full name" />
          </Field>
          <Field label="Pen Name / Display Name" error={errors.penName?.message}>
            <input {...register("penName")} className="form-input" placeholder="Shown publicly if shortlisted" />
          </Field>
          <Field label="Email Address" required error={errors.email?.message}>
            <input {...register("email")} type="email" className="form-input" placeholder="your@email.com" />
          </Field>
          <Field label="Phone / WhatsApp Number" required error={errors.phone?.message}>
            <input {...register("phone")} className="form-input" placeholder="+91 00000 00000" />
          </Field>
          <Field label="Age" required error={errors.age?.message}>
            <input {...register("age")} type="number" min="13" className="form-input" placeholder="25" />
          </Field>
          <Field label="City, Country" required error={errors.city?.message || errors.country?.message}>
            <div className="grid grid-cols-2 gap-3">
              <input {...register("city")} className="form-input" placeholder="City" />
              <input {...register("country")} className="form-input" placeholder="Country" />
            </div>
          </Field>
        </div>
      </div>

      {/* Entry Details */}
      <div className="border-t border-rule dark:border-night-rule pt-10 mt-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-ink dark:bg-night-text flex items-center justify-center flex-shrink-0">
            <span className="text-white dark:text-ink font-sans text-xs font-medium">02</span>
          </div>
          <h2 className="font-sans text-xl text-ink dark:text-night-text font-medium">Entry Details</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Category" required error={errors.category?.message}>
            <select {...register("category")} className="form-select">
              <option value="">Select category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </Field>
          <Field label="Title of Entry" required error={errors.entryTitle?.message}>
            <input {...register("entryTitle")} className="form-input" placeholder="Title of your writing" />
          </Field>
          <Field label="Language of Entry" required error={errors.language?.message}>
            <input {...register("language")} className="form-input" placeholder="English, Hindi, etc." />
          </Field>
          <Field label="Word Count" required error={errors.wordCount?.message}>
            <input {...register("wordCount")} className="form-input" placeholder="e.g. 2,500 words" />
          </Field>
          <FullWidth>
            <Field label="One-Line Description" required error={errors.logline?.message}>
              <input {...register("logline")} className="form-input" placeholder="A single sentence describing your entry" />
            </Field>
          </FullWidth>

          {/* File Upload */}
          <FullWidth>
            <label className="form-label">
              Upload Your Entry <span className="text-red-500">*</span>
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
              id="abcw-file-upload"
            />
            <label
              htmlFor="abcw-file-upload"
              className={`flex items-center gap-4 border-2 border-dashed px-6 py-6 cursor-pointer transition-colors duration-200 ${
                uploadState === "done"
                  ? "border-green-400 dark:border-green-700 bg-green-50 dark:bg-[#0A1A0A]"
                  : uploadState === "error"
                  ? "border-red-300 dark:border-red-900 bg-red-50 dark:bg-[#1A0000]"
                  : "border-rule dark:border-night-rule bg-paper-soft dark:bg-night-surface hover:border-ink-muted dark:hover:border-night-muted"
              }`}
            >
              <div
                className={`w-10 h-10 flex items-center justify-center flex-shrink-0 ${
                  uploadState === "done"
                    ? "text-green-600 dark:text-green-500"
                    : "text-ink-muted dark:text-night-muted"
                }`}
              >
                {uploadState === "done" ? <FileCheckIcon /> : <UploadIcon />}
              </div>
              <div className="flex-1">
                {uploadState === "idle" && (
                  <>
                    <p className="text-sm font-sans font-medium text-ink dark:text-night-text">
                      Click to upload your file
                    </p>
                    <p className="text-xs text-ink-muted dark:text-night-muted font-sans mt-0.5">
                      PDF, DOC, or DOCX — up to 10MB
                    </p>
                  </>
                )}
                {uploadState === "uploading" && (
                  <p className="text-sm font-sans font-medium text-ink dark:text-night-text">
                    Uploading...
                  </p>
                )}
                {uploadState === "done" && (
                  <>
                    <p className="text-sm font-sans font-medium text-green-700 dark:text-green-400">
                      {uploadedFileName}
                    </p>
                    <p className="text-xs text-ink-muted dark:text-night-muted font-sans mt-0.5">
                      Uploaded successfully — click to replace
                    </p>
                  </>
                )}
                {uploadState === "error" && (
                  <>
                    <p className="text-sm font-sans font-medium text-red-700 dark:text-red-400">
                      {uploadError}
                    </p>
                    <p className="text-xs text-ink-muted dark:text-night-muted font-sans mt-0.5">
                      Click to try again
                    </p>
                  </>
                )}
              </div>
            </label>
            {errors.fileUrl && uploadState !== "done" && (
              <p className="error-text">{errors.fileUrl.message}</p>
            )}
          </FullWidth>
        </div>
      </div>

      {/* Originality & Rights */}
      <div className="border-t border-rule dark:border-night-rule pt-10 mt-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-ink dark:bg-night-text flex items-center justify-center flex-shrink-0">
            <span className="text-white dark:text-ink font-sans text-xs font-medium">03</span>
          </div>
          <h2 className="font-sans text-xl text-ink dark:text-night-text font-medium">Originality & Rights</h2>
        </div>

        <div className="flex flex-col gap-5">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              {...register("isOriginalWork")}
              className="mt-0.5 w-4 h-4 accent-ink dark:accent-[#E8E6E1] cursor-pointer"
            />
            <div>
              <span className="text-sm font-sans text-ink dark:text-night-text group-hover:text-ink-muted dark:group-hover:text-night-muted transition-colors">
                This is my original, unpublished work, written by me.
              </span>
              {errors.isOriginalWork && <p className="error-text">{errors.isOriginalWork.message}</p>}
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              {...register("agreesToRules")}
              className="mt-0.5 w-4 h-4 accent-ink dark:accent-[#E8E6E1] cursor-pointer"
            />
            <div>
              <span className="text-sm font-sans text-ink dark:text-night-text group-hover:text-ink-muted dark:group-hover:text-night-muted transition-colors">
                I agree to the ABCW contest rules and prize terms.
              </span>
              {errors.agreesToRules && <p className="error-text">{errors.agreesToRules.message}</p>}
            </div>
          </label>

          <Field label="Have you used AI to generate any portion of this entry?" required error={errors.aiUsage?.message}>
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
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  error={errors.aiUsage?.message}
                />
              )}
            />
          </Field>
        </div>
      </div>

      {/* Prize Preference */}
      <div className="border-t border-rule dark:border-night-rule pt-10 mt-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-ink dark:bg-night-text flex items-center justify-center flex-shrink-0">
            <span className="text-white dark:text-ink font-sans text-xs font-medium">04</span>
          </div>
          <h2 className="font-sans text-xl text-ink dark:text-night-text font-medium">Prize Preference</h2>
        </div>

        <Field
          label="If you win 1st place, which would you prefer?"
          required
          error={errors.prizePreference?.message}
        >
          <Controller
            name="prizePreference"
            control={control}
            render={({ field }) => (
              <RadioGroup
                options={[
                  { value: "publishing", label: "Free Publishing with Full Copyright" },
                  { value: "cash", label: "₹500 Cash" },
                ]}
                value={field.value ?? ""}
                onChange={field.onChange}
                error={errors.prizePreference?.message}
              />
            )}
          />
        </Field>
      </div>

      {/* Error */}
      {submitError && (
        <div className="mt-8 border border-red-200 dark:border-red-900 bg-red-50 dark:bg-[#1A0000] px-5 py-4">
          <p className="text-sm text-red-700 dark:text-red-400 font-sans">{submitError}</p>
        </div>
      )}

      {/* Submit */}
      <div className="mt-12 pt-8 border-t border-rule dark:border-night-rule">
        <p className="text-xs text-ink-muted dark:text-night-muted font-sans mb-6 leading-relaxed max-w-lg">
          By submitting this entry, you confirm that all information provided is accurate and that you agree to the ABCW contest rules. Nishant Creations will contact you only if your entry is shortlisted or wins.
        </p>
        <button
          type="submit"
          disabled={loading || uploadState === "uploading" || uploadState !== "done"}
          className="btn-primary py-4 px-10 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
        >
          {loading ? (
            <span className="flex items-center gap-3">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Submitting Entry...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Submit Entry
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </button>
        {uploadState !== "done" && (
          <p className="text-xs text-ink-light dark:text-night-subtle font-sans mt-3">
            Upload your entry file above to enable submission.
          </p>
        )}
      </div>
    </form>
  );
}