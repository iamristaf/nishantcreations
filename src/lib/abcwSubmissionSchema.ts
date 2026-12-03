import { z } from "zod/v3";

export const abcwSubmissionSchema = z.object({
  // Entrant Information
  fullName: z.string().min(2, "Full name is required"),
  penName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Phone or WhatsApp number is required"),
  age: z.string().min(1, "Age is required"),
  city: z.string().min(1, "City is required"),
  country: z.string().min(1, "Country is required"),

  // Entry Details
  category: z.string().min(1, "Category is required"),
  entryTitle: z.string().min(1, "Title of entry is required"),
  language: z.string().min(1, "Language of entry is required"),
  wordCount: z.string().min(1, "Word count is required"),
  logline: z.string().min(10, "A one-line description is required"),

  // File upload — populated after Cloudinary upload completes
  fileUrl: z.string().min(1, "Please upload your entry file"),
  fileName: z.string().optional(),

  // Originality & Rights
  isOriginalWork: z.boolean().refine((v) => v === true, {
    message: "You must confirm this is your original, unpublished work",
  }),
  agreesToRules: z.boolean().refine((v) => v === true, {
    message: "You must agree to the contest rules and prize terms",
  }),
  aiUsage: z
    .enum(["no", "small", "significant"])
    .optional()
    .refine((v) => v !== undefined, { message: "Please select an option" }),

  // Prize Preference
  prizePreference: z
    .enum(["publishing", "cash"])
    .optional()
    .refine((v) => v !== undefined, {
      message: "Please select your preference if you win 1st place",
    }),
});

export type ABCWSubmissionFormData = z.infer<typeof abcwSubmissionSchema>;