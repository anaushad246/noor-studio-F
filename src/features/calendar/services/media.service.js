import { uploadMedia } from "../../../api/media.api";

export const MediaService = {
    /**
     * Idempotently resolves local media state, uploading local files to Cloudinary if needed.
     * Clears file object references and revokes Blob previews post-upload.
     *
     * @param {Object} mediaState
     * @param {Function} [onProgress] Callback to report state transitions (e.g. uploading/replacing)
     * @returns {Promise<Object>} Mapped Cloudinary imageUrl and publicId metadata block
     */
    async resolveMedia(mediaState, onProgress) {
        if (!mediaState) return null;

        // 1. Check idempotency: If already uploaded and no new file selected, bypass upload
        if (mediaState.imageUrl && mediaState.publicId && !mediaState.file) {
            return {
                imageUrl: mediaState.imageUrl,
                publicId: mediaState.publicId
            };
        }

        // 2. Upload file if local file exists
        if (mediaState.file) {
            if (onProgress) {
                onProgress(mediaState.publicId ? "replacing" : "uploading");
            }
            
            try {
                console.log("[MediaService] Local file detected, starting storage upload...");
                const response = await uploadMedia(mediaState.file);

                if (response && response.success && response.data) {
                    const { imageUrl, publicId } = response.data;
                    
                    // 3. Clear memory: Revoke browser Blob preview URL
                    if (mediaState.previewUrl && mediaState.previewUrl.startsWith("blob:")) {
                        URL.revokeObjectURL(mediaState.previewUrl);
                        console.log("[MediaService] Revoked Blob preview URL:", mediaState.previewUrl);
                    }

                    if (onProgress) {
                        onProgress("uploaded");
                    }

                    return {
                        imageUrl,
                        publicId
                    };
                } else {
                    throw new Error(response?.message || "Failed to upload image file.");
                }
            } catch (err) {
                if (onProgress) {
                    onProgress("failed");
                }
                throw err;
            }
        }

        // 3. Fallback: if no image at all, return nulls
        return {
            imageUrl: mediaState.imageUrl || null,
            publicId: mediaState.publicId || null
        };
    }
};
