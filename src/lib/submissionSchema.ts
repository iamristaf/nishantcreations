import { z } from "zod/v3";

export const submissionSchema = z.object({
  // Section 1
  fullName: z.string().min(2, "Full name is required"),
  penName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  country: z.string().min(1, "Country is required"),
  state: z.string().optional(),
  city: z.string().optional(),
  age: z.string().optional(),
  preferredLanguage: z.string().min(1, "Preferred language is required"),

  // Section 2
  publishedBefore: z.enum(["yes", "no"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  numberOfBooksPublished: z.string().optional(),
  bookTitles: z.string().optional(),
  publishingMethod: z.enum(["traditional", "self-published", "both"]).optional(),
  yearsOfExperience: z.string().optional(),
  writingAwards: z.string().optional(),
  currentlyWorkingOnOtherBooks: z.string().optional(),

  // Section 3
  storyTitle: z.string().min(1, "Story title is required"),
  subtitle: z.string().optional(),
  seriesName: z.string().optional(),
  genre: z.string().min(1, "Genre is required"),
  targetAudience: z.string().min(1, "Target audience is required"),
  storyType: z.string().min(1, "Story type is required"),
  manuscriptLanguage: z.string().min(1, "Manuscript language is required"),

  // Section 4
  oneLinePitch: z.string().min(10, "One-line pitch is required (min 10 characters)"),
  shortPitch: z.string().optional(),
  detailedSynopsis: z.string().min(50, "Please provide a detailed synopsis (min 50 characters)"),
  whyUnique: z.string().min(30, "Please explain what makes your story unique"),
  whyReadersCare: z.string().min(30, "Please explain why readers should care"),
  inspiration: z.string().optional(),

  // Section 5
  approximateWordCount: z.string().optional(),
  currentStatus: z.string().min(1, "Current status is required"),
  manuscriptCompleted: z.enum(["yes", "no"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  expectedWordCount: z.string().optional(),
  numberOfChapters: z.string().optional(),
  estimatedSeriesLength: z.string().optional(),

  // Section 6
  mainCharacterName: z.string().optional(),
  mainCharacterDescription: z.string().optional(),
  supportingCharacters: z.string().optional(),
  mainVillainDescription: z.string().optional(),
  characterRelationships: z.string().optional(),

  // Section 7
  storySetting: z.string().optional(),
  timePeriod: z.string().optional(),
  specialWorldDetails: z.string().optional(),
  magicTechnologySystem: z.string().optional(),

  // Section 8 - all required
  isOriginalWork: z.boolean().refine(v => v === true, { message: "You must confirm this is your original work" }),
  aiUsage: z.enum(["no", "small", "significant"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  publishedBefore2: z.enum(["no", "yes-self", "yes-traditional"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  currentlyUnderContract: z.enum(["yes", "no"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  ownsAllRights: z.boolean().refine(v => v === true, { message: "You must confirm you own all rights" }),

  // Section 9
  publishingInterests: z.array(z.string()).optional().default([]),
  willingToWorkWithEditors: z.enum(["yes", "no"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),
  willingToRevise: z.enum(["yes", "no"]).optional().refine(v => v !== undefined, { message: "Please select an option" }),

  // Section 10
  whyNishantCreations: z.string().min(30, "Please explain why you chose Nishant Creations"),
  futureWritingGoals: z.string().min(20, "Please share your future writing goals"),
});

export type SubmissionFormData = z.infer<typeof submissionSchema>;
