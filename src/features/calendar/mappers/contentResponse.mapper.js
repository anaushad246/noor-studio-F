/**
 * Normalizes raw backend content records retrieved from database
 * queries into structured data schemas matching frontend calendar nodes.
 */
export function mapContentResponse(apiContentItem) {
    if (!apiContentItem) return null;
    return {
        id: apiContentItem._id,
        title: apiContentItem.title || "",
        caption: apiContentItem.caption || "",
        tags: apiContentItem.tags || [],
        imageUrl: apiContentItem.imageUrl || "",
        publicId: apiContentItem.publicId || "",
        platform: apiContentItem.platform || "instagram",
        contentType: apiContentItem.contentType || "Post",
        language: apiContentItem.language || "English",
        status: apiContentItem.status || "Draft",
        scheduledDate: apiContentItem.scheduledDate || apiContentItem.publish?.scheduledFor || null,
        publish: apiContentItem.publish || {
            status: "Idle",
            provider: null,
            providerPostId: null,
            providerMetadata: null,
            scheduledFor: null,
            publishedAt: null,
            attempts: 0,
            lastAttemptAt: null,
            lastError: null
        }
    };
}
