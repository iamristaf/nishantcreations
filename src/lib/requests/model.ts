import { z } from "zod/v3";

export const supportCategories = ["Books and orders", "Publishing", "Apps and games", "Account", "Other"] as const;
export const supportStatuses = ["open", "in-review", "resolved"] as const;
export const manuscriptStatuses = ["submitted", "in-review", "shortlisted", "declined"] as const;

export type RequestKind = "support" | "manuscripts";
export type SupportStatus = (typeof supportStatuses)[number];
export type ManuscriptStatus = (typeof manuscriptStatuses)[number];
export type RequestStatus = SupportStatus | ManuscriptStatus;

export const requestLabels: Record<RequestStatus, string> = {
  open: "Open", "in-review": "In review", resolved: "Resolved",
  submitted: "Submitted", shortlisted: "Shortlisted", declined: "Declined",
};

export function isRequestKind(kind: string): kind is RequestKind {
  return kind === "support" || kind === "manuscripts";
}

export const supportSchema = z.object({
  category: z.enum(supportCategories),
  title: z.string().trim().min(5, "Enter a subject with at least 5 characters.").max(120),
  message: z.string().trim().min(15, "Describe the issue in at least 15 characters.").max(4000),
});

export const replySchema = z.string().trim().min(1).max(4000);

/** Whether the requester may post messages. Manuscripts only open the conversation while under review. */
export function userCanReply(kind: RequestKind, status: RequestStatus) {
  return kind === "support" ? status !== "resolved" : status === "in-review";
}

export const manuscriptStages = [
  { status: "submitted", label: "Submitted", hint: "We have your story" },
  { status: "in-review", label: "In review", hint: "Our editors are reading" },
  { status: "decision", label: "Decision", hint: "Shortlisted or declined" },
] as const;

export const manuscriptGuidance: Record<(typeof manuscriptStatuses)[number], { title: string; text: string }> = {
  submitted: {
    title: "We’ve received your manuscript",
    text: "It’s in the queue for an editor. Nothing is needed from you right now. We’ll update this page as soon as the review starts.",
  },
  "in-review": {
    title: "An editor is reviewing your story",
    text: "Our team may have questions or feedback. You can message the editorial team below while the review is open.",
  },
  shortlisted: {
    title: "Congratulations, you’re shortlisted",
    text: "Your story made it to the shortlist. The editorial team will contact you by email about the next steps. Messaging is closed on this page.",
  },
  declined: {
    title: "We’re not moving forward this time",
    text: "Thank you for trusting us with your story. Any feedback from the team is shown in the updates below. You’re welcome to submit a different story in the future.",
  },
};
