export const PLATFORMS = {
  FACEBOOK: "facebook",
  INSTAGRAM: "instagram",
  YOUTUBE: "youtube",
  LINKEDIN: "linkedin",
  WEBSITE: "website",
  X: "x",
};

export const CONTENT_TYPES = {
  POST: "Post",
  REEL: "Reel",
  STORY: "Story",
  BLOG: "Blog",
  VIDEO: "Video",
};

export const CONTENT_STATUS = {
  DRAFT: "Draft",
  GENERATED: "Generated",
  SCHEDULED: "Scheduled",
};

export const PUBLISH_STATUS = {
  IDLE: "Idle",
  PUBLISHING: "Publishing",
  PUBLISHED: "Published",
  FAILED: "Failed",
};

export const CONTENT_ACTIONS = Object.freeze({
  SAVE: "SAVE",
  SCHEDULE: "SCHEDULE",
  PUBLISH: "PUBLISH",
  RETRY: "RETRY",
});

export const LANGUAGES = {
  ENGLISH: "English",
  URDU: "اردو",
  HINDI: "हिन्दी",
  ARABIC: "العربية",
};

export const PLATFORM_OPTIONS = Object.values(PLATFORMS);

export const AI_PLATFORM_OPTIONS = [
  PLATFORMS.INSTAGRAM,
  PLATFORMS.X,
  PLATFORMS.LINKEDIN,
  PLATFORMS.FACEBOOK,
  PLATFORMS.YOUTUBE,
];

export const CONTENT_TYPE_OPTIONS = Object.values(CONTENT_TYPES);

export const LANGUAGE_OPTIONS = Object.values(LANGUAGES);

export const PLATFORM_LABELS = {
  [PLATFORMS.FACEBOOK]: "Facebook",
  [PLATFORMS.INSTAGRAM]: "Instagram",
  [PLATFORMS.YOUTUBE]: "YouTube",
  [PLATFORMS.LINKEDIN]: "LinkedIn",
  [PLATFORMS.WEBSITE]: "Website",
  [PLATFORMS.X]: "X (Twitter)",
};
