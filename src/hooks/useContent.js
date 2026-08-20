import { useState, useCallback, useMemo } from "react";
import {
  getAllContent,
  createContent as apiCreateContent,
  updateContent as apiUpdateContent,
  deleteContent as apiDeleteContent,
  duplicateContent as apiDuplicateContent
} from "../api/content.api";
import { publishContent as apiPublishContent } from "../api/publish.api";
import { MediaService } from "../features/calendar/services/media.service";

export const useContent = () => {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchContent = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resData = await getAllContent();
      if (resData && resData.success && Array.isArray(resData.data)) {
        setContents(resData.data);
        return resData.data;
      } else if (Array.isArray(resData)) {
        setContents(resData);
        return resData;
      } else {
        setContents([]);
        return [];
      }
    } catch (err) {
      console.error("Failed to load content:", err);
      setError(err.response?.data?.message || "Could not sync content calendar rows.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      let finalPayload = { ...formData };
      
      const mediaResult = await MediaService.resolveMedia({
          file: formData.file,
          previewUrl: formData.previewUrl,
          imageUrl: formData.imageUrl || formData.url,
          publicId: formData.publicId
      });

      if (mediaResult) {
          finalPayload.imageUrl = mediaResult.imageUrl;
          finalPayload.publicId = mediaResult.publicId;
      }

      // Strip frontend UI helper properties centrally
      delete finalPayload.file;
      delete finalPayload.previewUrl;
      delete finalPayload.uploadState;

      const res = await apiCreateContent(finalPayload);
      return res;
    } catch (err) {
      console.error("Failed to create content:", err);
      setError(err.response?.data?.message || "Failed to create content.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const update = useCallback(async (id, formData) => {
    setLoading(true);
    setError(null);
    try {
      let finalPayload = { ...formData };

      const mediaResult = await MediaService.resolveMedia({
          file: formData.file,
          previewUrl: formData.previewUrl,
          imageUrl: formData.imageUrl || formData.url,
          publicId: formData.publicId
      });

      if (mediaResult) {
          finalPayload.imageUrl = mediaResult.imageUrl;
          finalPayload.publicId = mediaResult.publicId;
      }

      // Strip frontend UI helper properties centrally
      delete finalPayload.file;
      delete finalPayload.previewUrl;
      delete finalPayload.uploadState;

      const res = await apiUpdateContent(id, finalPayload);
      return res;
    } catch (err) {
      console.error("Failed to update content:", err);
      setError(err.response?.data?.message || "Failed to update content.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiDeleteContent(id);
      return res;
    } catch (err) {
      console.error("Failed to delete content:", err);
      setError(err.response?.data?.message || "Failed to delete content.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const publish = useCallback(async (id) => {
    // 1. Optimistic update in local state: set publish.status to "Publishing"
    setContents((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              publish: {
                ...(item.publish || {}),
                status: "Publishing",
                lastError: null
              }
            }
          : item
      )
    );

    try {
      const res = await apiPublishContent(id);
      
      // 2. Resolve local state with backend response details on success
      if (res && res.success && res.data) {
        setContents((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  publish: {
                    ...(item.publish || {}),
                    status: res.data.status,
                    publishedAt: res.data.publishedAt,
                    provider: res.data.provider,
                    providerPostId: res.data.providerPostId,
                    providerMetadata: res.data.providerMetadata,
                    lastError: null
                  }
                }
              : item
          )
        );
      } else {
        // Fallback: sync from server
        await fetchContent();
      }
      return res;
    } catch (err) {
      console.error("Failed to publish content:", err);
      // 3. Set publish.status to "Failed" and record error in local state
      const errMsg = err.response?.data?.message || err.message || "Failed to publish.";
      setContents((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                publish: {
                  ...(item.publish || {}),
                  status: "Failed",
                  lastError: errMsg
                }
              }
            : item
        )
      );
      throw err;
    }
  }, [fetchContent]);

  const duplicate = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiDuplicateContent(id);
      await fetchContent();
      return res?.data || res;
    } catch (err) {
      console.error("Failed to duplicate content:", err);
      setError(err.response?.data?.message || "Failed to duplicate content.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchContent]);

  const actions = useMemo(() => ({
    fetch: fetchContent,
    create,
    update,
    remove,
    publish,
    duplicate
  }), [fetchContent, create, update, remove, publish, duplicate]);

  return {
    contents,
    loading,
    error,
    actions
  };
};
export default useContent;
