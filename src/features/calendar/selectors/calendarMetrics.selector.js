import { CONTENT_STATUS, PUBLISH_STATUS } from "@/constants/content";

/**
 * Pure Selector Function to calculate metrics from content items array.
 * Reusable across Dashboard, Calendar, Analytics, and Navigation.
 */
export function calendarMetricsSelector(contentItems = []) {
    const safeItems = Array.isArray(contentItems) ? contentItems : [];

    let total = safeItems.length;
    let scheduled = 0;
    let published = 0;
    let draft = 0;
    let facebookCount = 0;
    let instagramCount = 0;
    let xCount = 0;

    for (const item of safeItems) {
        const isPublished = item.publish?.status === PUBLISH_STATUS.PUBLISHED || item.status === CONTENT_STATUS.PUBLISHED;
        const isScheduled = item.status === CONTENT_STATUS.SCHEDULED || (item.publish?.status && item.publish.status !== PUBLISH_STATUS.IDLE && !isPublished);

        if (isPublished) {
            published++;
        } else if (isScheduled) {
            scheduled++;
        } else {
            draft++;
        }

        const platformKey = item.platform?.toLowerCase();
        if (platformKey === "facebook") facebookCount++;
        else if (platformKey === "instagram") instagramCount++;
        else if (platformKey === "x" || platformKey === "twitter") xCount++;
    }

    return {
        total,
        scheduled,
        published,
        draft,
        facebookCount,
        instagramCount,
        xCount
    };
}
