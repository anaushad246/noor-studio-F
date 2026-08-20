import { useState, useCallback } from "react";
import { generateContent } from "../../../api/ai.api";

/**
 * Stateless React hook to execute AI content generation.
 * Handles loading and error states, and returns generation results.
 * Gracefully parses response objects with or without a 'data' envelope.
 */
export function useGenerateContent() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const generate = useCallback(async (payload) => {
        setLoading(true);
        setError(null);
        try {
            const res = await generateContent(payload);
            if (res && res.success) {
                // Returns wrapped data if it exists, otherwise falls back to raw payload body
                return res.data !== undefined ? res.data : res;
            } else {
                throw new Error(res?.message || "Failed to generate content.");
            }
        } catch (err) {
            const errMsg = err.response?.data?.message || err.message || "Something went wrong during generation.";
            setError(errMsg);
            throw new Error(errMsg);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        loading,
        error,
        generate
    };
}
