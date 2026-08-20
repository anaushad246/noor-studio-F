import { CONTENT_ACTIONS, PLATFORM_LABELS } from "@/constants/content";
import { normalizePlatform } from "@/utils/platform.util";

/**
 * Pure Read Model Mapper for Step 5 (Schedule Checkout) Live Intent Summary Card
 */
export function buildIntentSummary(wizardData) {
    const rawPlatform = wizardData?.content?.platform;
    const normalizedKey = normalizePlatform(rawPlatform);
    const platformLabel = PLATFORM_LABELS[normalizedKey] || "Facebook";

    const action = wizardData?.schedule?.action || CONTENT_ACTIONS.SAVE;
    const scheduledAt = wizardData?.schedule?.scheduledAt;
    const useAiSuggestion = wizardData?.schedule?.useAiSuggestion;

    let actionLabel = "Save as Draft";
    let buttonLabel = "Save Draft 💾";
    let scheduleLabel = "Stored inside local draft buffer";

    if (action === CONTENT_ACTIONS.PUBLISH) {
        actionLabel = "Publish Live Now";
        buttonLabel = "Publish Live Now 🚀";
        scheduleLabel = "Immediate broadcast dispatch";
    } else if (action === CONTENT_ACTIONS.SCHEDULE) {
        actionLabel = "Queue Schedule";
        buttonLabel = "Schedule Post ⏰";
        if (useAiSuggestion) {
            scheduleLabel = "Locked to AI Peak Engagement Slot";
        } else if (scheduledAt) {
            scheduleLabel = new Date(scheduledAt).toLocaleString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });
        } else {
            scheduleLabel = "Target date not selected yet";
        }
    }

    return {
        platformKey: normalizedKey,
        platformLabel,
        action,
        actionLabel,
        buttonLabel,
        scheduleLabel
    };
}
