export enum FeedbackStatus {
  SUBMITTED = "submitted",
  IN_PROGRESS = "in_progress",
  REVIEWED = "reviewed",
  RESOLVED = "resolved",
}

export enum FeedbackCategory {
  BUG_REPORT = "bug_report",
  FEATURE_REQUEST = "feature_request",
  GENERAL_FEEDBACK = "general_feedback",
}

export const FeedbackStatusDisplayValues: Record<FeedbackStatus, string> = {
  [FeedbackStatus.SUBMITTED]: "Submitted",
  [FeedbackStatus.IN_PROGRESS]: "In Progress",
  [FeedbackStatus.REVIEWED]: "Reviewed",
  [FeedbackStatus.RESOLVED]: "Resolved",
};

export const FeedbackCategoryDisplayValues: Record<FeedbackCategory, string> = {
  [FeedbackCategory.BUG_REPORT]: "Bug Report",
  [FeedbackCategory.FEATURE_REQUEST]: "Feature Request",
  [FeedbackCategory.GENERAL_FEEDBACK]: "General Feedback",
};
