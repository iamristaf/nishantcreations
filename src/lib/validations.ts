import { z } from "zod/v3";

export const submissionSchema = z.object({
  // Section 1
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  penName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  country: z.string().min(1, "Please select your country"),
  state: z.string().optional(),
  city: z.string().optional(),
  age: z.string().optional(),
  preferredLanguage: z.string().min(1, "Please select your preferred language"),

  // Section 2
  publishedBefore: z.enum(["yes", "no"]),
  numberOfBooksPublished: z.string().optional(),
  bookTitles: z.string().optional(),
  publishingMethod: z.enum(["traditional", "self-published", "both"]).optional(),
  yearsOfExperience: z.string().optional(),
  writingAwards: z.string().optional(),
  currentlyWriting: z.string().optional(),

  // Section 3
  storyTitle: z.string().min(1, "Story title is required"),
  subtitle: z.string().optional(),
  seriesName: z.string().optional(),
  genre: z.string().min(1, "Please select a genre"),
  targetAudience: z.string().min(1, "Please select a target audience"),
  storyType: z.string().min(1, "Please select a story type"),
  manuscriptLanguage: z.string().min(1, "Please select the manuscript language"),

  // Section 4
  oneLinePitch: z.string().min(10, "Please provide a one-line pitch (at least 10 characters)"),
  shortPitch: z.string().optional(),
  detailedSynopsis: z.string().min(50, "Synopsis must be at least 50 characters"),
  uniquenessFactor: z.string().min(20, "Please explain what makes your story unique"),
  whyReadersCareFactor: z.string().min(20, "Please explain why readers should care"),
  inspiration: z.string().optional(),

  // Section 5
  approximateWordCount: z.string().optional(),
  currentStatus: z.string().min(1, "Please select the current status"),
  manuscriptCompleted: z.enum(["yes", "no"]),
  expectedWordCount: z.string().optional(),
  numberOfChapters: z.string().optional(),
  estimatedSeriesLength: z.string().optional(),

  // Section 6
  mainCharacterName: z.string().optional(),
  mainCharacterDescription: z.string().optional(),
  supportingCharacters: z.string().optional(),
  villainDescription: z.string().optional(),
  characterRelationships: z.string().optional(),

  // Section 7
  storySetting: z.string().optional(),
  timePeriod: z.string().optional(),
  specialWorldDetails: z.string().optional(),
  magicTechSystem: z.string().optional(),

  // Section 8 (All Required)
  isOriginalWork: z.boolean().refine((val) => val === true, {
    message: "You must confirm this is your original work",
  }),
  aiAssistance: z.enum(["no", "small", "significant"]),
  previouslyPublished: z.enum(["no", "self-published", "traditional"]),
  underContract: z.enum(["yes", "no"]),
  ownsAllRights: z.boolean().refine((val) => val === true, {
    message: "You must confirm you own all rights to this work",
  }),

  // Section 9
  publishingInterests: z.array(z.string()).min(1, "Please select at least one publishing interest"),
  willingToWorkWithEditors: z.enum(["yes", "no"]),
  willingToRevise: z.enum(["yes", "no"]),

  // Section 10
  whyNishantCreations: z.string().min(30, "Please provide a detailed answer (at least 30 characters)"),
  futureGoals: z.string().min(30, "Please share your future writing goals (at least 30 characters)"),
});

export type SubmissionFormValues = z.infer<typeof submissionSchema>;
