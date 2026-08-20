import { useState, useCallback } from "react";
import { createContent, updateContent } from "../../../api/content.api";
import { MediaService } from "../services/media.service";

/**
 * Stateless React hook to persist draft edits or manual posts.
 * Handles loading and error states, and returns persistence results.
 */
export function useSaveContent() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const save = useCallback(async (payload, id, mediaState) => {
        setLoading(true);
        setError(null);
        try {
            let finalPayload = { ...payload };
            
            // Resolve media upload if mediaState is provided
            if (mediaState) {
                const mediaResult = await MediaService.resolveMedia(mediaState);
                if (mediaResult) {
                    finalPayload.imageUrl = mediaResult.imageUrl;
                    finalPayload.publicId = mediaResult.publicId;
                }
            }

            // Strip frontend UI helper properties centrally
            delete finalPayload.file;
            delete finalPayload.previewUrl;
            delete finalPayload.uploadState;

            let res;
            if (id) {
                res = await updateContent(id, finalPayload);
            } else {
                res = await createContent(finalPayload);
            }
            if (res && res.success) {
                return res.data;
            } else {
                throw new Error(res?.message || "Failed to persist content changes.");
            }
        } catch (err) {
            const errMsg = err.response?.data?.message || err.message || "Failed to persist content changes.";
            setError(errMsg);
            throw new Error(errMsg);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        save
    };
}
