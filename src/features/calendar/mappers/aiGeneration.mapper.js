/**
 * Normalizes raw backend AI generation response data
 * to match internal wizard state properties.
 * Handles responses with and without a 'data' wrapper,
 * and converts hashtag arrays into a space-separated hashtag string.
 */
export function mapAiGenerationResponse(apiResponseData) {
    if (!apiResponseData) return null;
    
    // Support both wrapper layouts ({ success: true, data: { ... } } vs { success: true, content: ... })
    const data = apiResponseData.data || apiResponseData;

    // Convert hashtags array to a single string e.g. ["Reflect", "Quran"] to "#Reflect #Quran"
    let hashtagsStr = "";
    if (Array.isArray(data.content?.hashtags)) {
        hashtagsStr = data.content.hashtags
            .filter(t => t && t.trim() !== "")
            .map(t => t.trim().startsWith("#") ? t.trim() : `#${t.trim()}`)
            .join(" ");
    } else if (typeof data.content?.hashtags === "string") {
        hashtagsStr = data.content.hashtags;
    }

    return {
        contentId: data.contentId || null,
        title: data.content?.title || "",
        caption: data.content?.caption || "",
        hashtags: hashtagsStr,
        imageUrl: data.image?.imageUrl || null,
        altText: data.image?.altText || ""
    };
}
