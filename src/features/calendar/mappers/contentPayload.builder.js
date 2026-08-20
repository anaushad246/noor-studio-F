import { CONTENT_ACTIONS } from "@/constants/content";
import { normalizePlatform } from "@/utils/platform.util";

/**
 * Utility mapper to translate internal wizard FSM state objects
 * into strict DTO packages expected by the backend controllers.
 */
export function buildContentPayload(wizardData) {
    const { platform, preset, language } = wizardData.content;
    const { generation, media } = wizardData.generated;
    const { action = CONTENT_ACTIONS.SAVE, scheduledAt } = wizardData.schedule;
    
    // Convert a space-separated hashtag block string e.g. "#Hadith #Reflect" into array of clean tags ["Hadith", "Reflect"]
    const tags = generation.hashtags
        ? generation.hashtags
            .split(/\s+/)
            .filter(t => t.trim().startsWith("#"))
            .map(t => t.trim().replace(/^#+/, ""))
        : [];

    const normalizedPlatform = normalizePlatform(platform);

    const imageUrl = media?.url || media?.imageUrl || wizardData?.media?.url || wizardData?.media?.imageUrl || "";
    const publicId = media?.publicId || wizardData?.media?.publicId || "";

    const payload = {
        title: generation.title || "Untitled Campaign",
        caption: generation.caption || "",
        tags,
        platform: normalizedPlatform,
        contentType: preset || "Custom",
        language: language,
        status: action === CONTENT_ACTIONS.SCHEDULE || action === CONTENT_ACTIONS.PUBLISH ? "Scheduled" : "Draft",
        scheduledDate: scheduledAt || new Date().toISOString(),
        action
    };

    if (imageUrl) payload.imageUrl = imageUrl;
    if (publicId) payload.publicId = publicId;

    return payload;
}
