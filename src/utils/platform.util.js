/**
 * Normalizes and validates social platform string keys for frontend components.
 * Single source of truth for platform sanitization.
 */
const SUPPORTED_PLATFORMS = new Set(["facebook", "instagram", "x", "linkedin", "youtube", "website"]);

export function normalizePlatform(platform) {
    if (!platform || typeof platform !== "string") {
        return "facebook";
    }

    const sanitized = platform.trim().toLowerCase();
    
    if (sanitized === "twitter") return "x";
    if (sanitized === "fb") return "facebook";
    if (sanitized === "ig" || sanitized === "insta") return "instagram";
    if (sanitized === "li" || sanitized === "linked-in") return "linkedin";
    if (sanitized === "yt") return "youtube";

    if (!SUPPORTED_PLATFORMS.has(sanitized)) {
        return "facebook";
    }

    return sanitized;
}
