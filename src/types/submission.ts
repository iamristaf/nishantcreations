export interface SubmissionFormData {
  // Section 1 - Author Information
  fullName: string;
  penName?: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  country: string;
  state?: string;
  city?: string;
  age?: string;
  preferredLanguage: string;

  // Section 2 - Author Background
  publishedBefore: "yes" | "no" | "";
  numberOfBooksPublished?: string;
  bookTitles?: string;
  publishingMethod?: "traditional" | "self-published" | "both" | "";
  yearsOfExperience?: string;
  writingAwards?: string;
  currentlyWorkingOnOtherBooks?: string;

  // Section 3 - Story Information
  storyTitle: string;
  subtitle?: string;
  seriesName?: string;
  genre: string;
  targetAudience: string;
  storyType: string;
  manuscriptLanguage: string;

  // Section 4 - Story Pitch
  oneLinePitch: string;
  shortPitch?: string;
  detailedSynopsis: string;
  whyUnique: string;
  whyReadersCare: string;
  inspiration?: string;

  // Section 5 - Content Details
  approximateWordCount?: string;
  currentStatus: string;
  manuscriptCompleted: "yes" | "no" | "";
  expectedWordCount?: string;
  numberOfChapters?: string;
  estimatedSeriesLength?: string;

  // Section 6 - Characters
  mainCharacterName?: string;
  mainCharacterDescription?: string;
  supportingCharacters?: string;
  mainVillainDescription?: string;
  characterRelationships?: string;

  // Section 7 - World Building
  storySetting?: string;
  timePeriod?: string;
  specialWorldDetails?: string;
  magicTechnologySystem?: string;

  // Section 8 - Rights & Ownership
  isOriginalWork: boolean;
  aiUsage: "no" | "small" | "significant" | "";
  publishedBefore2: "no" | "yes-self" | "yes-traditional" | "";
  currentlyUnderContract: "yes" | "no" | "";
  ownsAllRights: boolean;

  // Section 9 - Publishing Interest
  publishingInterests: string[];
  willingToWorkWithEditors: "yes" | "no" | "";
  willingToRevise: "yes" | "no" | "";

  // Section 10 - Final Questions
  whyNishantCreations: string;
  futureWritingGoals: string;
}
