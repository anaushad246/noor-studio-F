import React, { useState, useEffect, useRef } from "react";
import { X, Trash2, Copy, ExternalLink, CheckCircle2, Lock } from "lucide-react";
import { formatDatetimeLocal } from "@/utils/date";
import { PLATFORMS, PLATFORM_OPTIONS, PLATFORM_LABELS, CONTENT_TYPES, CONTENT_TYPE_OPTIONS, CONTENT_STATUS, PUBLISH_STATUS, CONTENT_ACTIONS } from "@/constants/content";
import { normalizePlatform } from "@/utils/platform.util";
import { StatusBadge, PublishTimeline, PublishMetadata, PublishHistory, PublishActionButton } from "./publishing";
import { PublishHistoryTimeline } from "./publishing/PublishHistoryTimeline";

export const ContentModal = ({
  isOpen,
  onClose,
  onSubmit,
  onDelete,
  onPublish,
  onDuplicate,
  initialDate,
  selectedItem,
  injectedAiPackage,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    caption: "",
    platform: PLATFORMS.FACEBOOK,
    contentType: CONTENT_TYPES.POST,
    scheduledDate: "",
    status: CONTENT_STATUS.DRAFT,
    imageUrl: "",
    publicId: "",
    file: null,
    previewUrl: null,
    uploadState: "idle"
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Hydrate the form dynamically based on Create, Edit, or AI Injection mode
  useEffect(() => {
    if (selectedItem) {
      // 1. EDIT MODE: Populate with existing database post parameters
      setFormData({
        title: selectedItem.title || "",
        caption: selectedItem.caption || "",
        platform: normalizePlatform(selectedItem.platform),
        contentType: selectedItem.contentType || CONTENT_TYPES.POST,
        scheduledDate: selectedItem.scheduledDate ? formatDatetimeLocal(selectedItem.scheduledDate) : formatDatetimeLocal(initialDate),
        status: selectedItem.status || CONTENT_STATUS.DRAFT,
        imageUrl: selectedItem.imageUrl || "",
        publicId: selectedItem.publicId || "",
        file: null,
        previewUrl: null,
        uploadState: "idle"
      });
    } else if (injectedAiPackage) {
      // 2. 🪄 BRAND NEW: AI INTERACTIVE WORKFLOW HYDRATION MODE!
      // Extract structure components generated via OpenRouter pipeline execution loops
      const { suggestedTitle = "", caption = "", tags = [] } = injectedAiPackage;

      // Automatic parameter normalization maps
      setFormData({
        title: suggestedTitle,
        caption: caption,
        platform: PLATFORMS.INSTAGRAM, // Default placeholder target fallback
        contentType: CONTENT_TYPES.POST,
        scheduledDate: formatDatetimeLocal(initialDate),
        status: CONTENT_STATUS.GENERATED,
        // Map clean array variables back to a single string chain mapping
        tags: Array.isArray(tags) ? tags.map(t => `#${t}`).join(" ") : "",
        imageUrl: injectedAiPackage.mediaUrl || "",
        publicId: injectedAiPackage.publicId || "",
        file: null,
        previewUrl: null,
        uploadState: "idle"
      });
    } else {
      // 3. REGULAR FRESH CREATE MODE: Standard blank layout fields definition
      setFormData({
        title: "",
        caption: "",
        platform: PLATFORMS.INSTAGRAM,
        contentType: CONTENT_TYPES.POST,
        scheduledDate: formatDatetimeLocal(initialDate),
        status: CONTENT_STATUS.DRAFT,
        imageUrl: "",
        publicId: "",
        file: null,
        previewUrl: null,
        uploadState: "idle"
      });
    }
  }, [selectedItem, initialDate, injectedAiPackage, isOpen]); // Registered 'injectedAiPackage' dependency hook!

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        file: file,
        previewUrl: URL.createObjectURL(file),
        imageUrl: "", // Clear URL to trigger new upload
        publicId: prev.publicId // Retain old public ID for safe deletion cleanup task
      }));
      
      // Clear input element value to ensure repeating selections fires onChange
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.title || !formData.platform || !formData.contentType || !formData.scheduledDate) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      // Pass the data up to the parent view to handle the API call
      await onSubmit({
        ...formData,
        scheduledDate: new Date(formData.scheduledDate).toISOString(), // Ensure UTC for backend
      });
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to save calendar item. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    setError("");
    setLoading(true);
    try {
      await onDelete(selectedItem._id);
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to delete item.");
    } finally {
      setLoading(false);
    }
  };

  const handlePublishAction = async () => {
    if (!selectedItem) return;
    setError("");
    setLoading(true);
    try {
      await onSubmit({
        ...formData,
        action: CONTENT_ACTIONS.PUBLISH,
        scheduledDate: new Date(formData.scheduledDate).toISOString(),
      });
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to publish content.");
    } finally {
      setLoading(false);
    }
  };

  const handleDuplicateAction = async () => {
    if (!selectedItem || !onDuplicate) return;
    setError("");
    setLoading(true);
    try {
      await onDuplicate(selectedItem._id);
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to duplicate content.");
    } finally {
      setLoading(false);
    }
  };

  const isPublished = selectedItem?.publish?.status === PUBLISH_STATUS.PUBLISHED || selectedItem?.status === CONTENT_STATUS.PUBLISHED;

  const getPublishAction = () => {
    const pubStatus = selectedItem?.publish?.status || PUBLISH_STATUS.IDLE;

    if (formData.status !== CONTENT_STATUS.SCHEDULED) {
      if (formData.status === CONTENT_STATUS.DRAFT) {
        return { label: "Generate First", disabled: true, variant: "disabled", onClick: null };
      }
      return { label: "Schedule First", disabled: true, variant: "disabled", onClick: null };
    }

    switch (pubStatus) {
      case PUBLISH_STATUS.PUBLISHING:
        return { label: "Publishing...", disabled: true, variant: "disabled", onClick: null };
      case PUBLISH_STATUS.PUBLISHED:
        return { label: "Published ✓", disabled: true, variant: "success", onClick: null };
      case PUBLISH_STATUS.FAILED:
        return { label: "Retry Publish", disabled: false, variant: "danger", onClick: handlePublishAction };
      default: // Idle
        return { label: "Publish Now", disabled: false, variant: "primary", onClick: handlePublishAction };
    }
  };

  const publishAction = getPublishAction();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay with Blur */}
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col font-sans text-slate-100 max-h-[90vh]">

        {/* Header */}
        <div className="px-6 py-4 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            {isPublished ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Published Post Details
              </>
            ) : selectedItem ? (
              "Edit Content"
            ) : (
              "Plan New Post"
            )}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Form Body or Published Details View */}
        {isPublished ? (
          <div className="p-6 overflow-y-auto space-y-4 flex-1 select-none">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {error}
              </div>
            )}

            {/* Immutability Banner */}
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-2.5 text-xs text-emerald-300">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block">Published (Immutable History)</span>
                <p className="text-slate-400 text-[11px] leading-normal mt-0.5">
                  This content has already been published to social media. To make changes, create a draft copy.
                </p>
              </div>
            </div>

            {/* Media Asset Preview */}
            {formData.imageUrl && (
              <div className="rounded-xl overflow-hidden aspect-video border border-slate-800 bg-slate-950 flex items-center justify-center">
                <img src={formData.imageUrl} alt="Published post media asset" className="w-full h-full object-cover" />
              </div>
            )}

            {/* Title */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Title</span>
              <h4 className="text-base font-bold text-white leading-snug">{formData.title}</h4>
            </div>

            {/* Metadata Badges Grid */}
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950/60 rounded-xl border border-slate-850 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Target Platform</span>
                <span className="font-bold text-slate-200 capitalize">{PLATFORM_LABELS[formData.platform] || formData.platform} ({formData.contentType})</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Published At</span>
                <span className="font-semibold text-slate-300 font-mono">
                  {selectedItem?.publish?.publishedAt 
                    ? new Date(selectedItem.publish.publishedAt).toLocaleString() 
                    : formData.scheduledDate}
                </span>
              </div>
            </div>

            {/* Caption Copy */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Caption / Copy</span>
              <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-300 whitespace-pre-wrap font-sans leading-relaxed max-h-48 overflow-y-auto">
                {formData.caption}
              </div>
            </div>

            {/* Social Permalink Link Placeholder */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-slate-850">
              <span className="font-mono text-[11px] text-slate-500">Provider ID: {selectedItem?.publish?.providerPostId || "N/A"}</span>
              <button
                type="button"
                disabled
                className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 opacity-60 cursor-not-allowed select-none"
                title="Live post permalinks will be available in future provider update"
              >
                <span>View on {PLATFORM_LABELS[formData.platform] || formData.platform}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Audit History Timeline */}
            <div className="pt-4 border-t border-slate-850">
              <PublishHistoryTimeline contentId={selectedItem._id} />
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {error}
              </div>
            )}

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Daily Quran Verse Reminder"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Platform & Content Type split */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-355 uppercase tracking-wider">
                  Platform <span className="text-red-400">*</span>
                </label>
                <select
                  name="platform"
                  value={formData.platform}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3 text-sm text-slate-300 focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  {PLATFORM_OPTIONS.map((plat) => (
                    <option key={plat} value={plat}>
                      {PLATFORM_LABELS[plat] || plat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-355 uppercase tracking-wider">
                  Content Type <span className="text-red-400">*</span>
                </label>
                <select
                  name="contentType"
                  value={formData.contentType}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-855 rounded-xl py-2.5 px-3 text-sm text-slate-305 focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  {CONTENT_TYPE_OPTIONS.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Scheduled Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider">
                Scheduled Date & Time <span className="text-red-400">*</span>
              </label>
              <input
                type="datetime-local"
                name="scheduledDate"
                value={formData.scheduledDate}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Status */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3 text-sm text-slate-300 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value={CONTENT_STATUS.DRAFT}>Draft</option>
                <option value={CONTENT_STATUS.GENERATED}>Generated</option>
                <option value={CONTENT_STATUS.SCHEDULED}>Scheduled</option>
              </select>
            </div>

            {/* Media File Attachment */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider block">
                Image Attachment
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
              />
              {formData.previewUrl || formData.imageUrl ? (
                <div className="relative rounded-xl overflow-hidden aspect-video border border-slate-800 bg-slate-950 flex items-center justify-center group select-none">
                  <img
                    src={formData.previewUrl || formData.imageUrl}
                    alt="Post media asset"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-white text-slate-900 text-xs font-bold rounded-lg hover:bg-slate-250 transition-colors cursor-pointer"
                    >
                      Replace Image
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({
                        ...prev,
                        file: null,
                        previewUrl: null,
                        imageUrl: "",
                        publicId: ""
                      }))}
                      className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-500 transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-4 border border-dashed border-slate-800 hover:border-emerald-500/40 rounded-xl flex flex-col items-center justify-center text-xs text-slate-400 gap-1.5 bg-slate-950/20 hover:bg-slate-950/40 transition-all cursor-pointer"
                >
                  <span>📷 Upload custom image asset (web-safe only)</span>
                </button>
              )}
            </div>

            {/* Caption */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-350 uppercase tracking-wider">
                Caption / Content Copy
              </label>
              <textarea
                name="caption"
                value={formData.caption}
                onChange={handleChange}
                rows={4}
                placeholder="Enter details, caption copies, references, or links here..."
                className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              />
            </div>

            {/* Timeline and History Panel */}
            {selectedItem && (
              <div className="space-y-4 border-t border-slate-800 pt-4 mt-4">
                <PublishTimeline
                  contentStatus={formData.status}
                  publishStatus={selectedItem.publish?.status || PUBLISH_STATUS.IDLE}
                  error={selectedItem.publish?.lastError}
                />
                <PublishHistoryTimeline contentId={selectedItem._id} />
                <PublishMetadata
                  publish={selectedItem.publish}
                  createdAt={selectedItem.createdAt}
                  updatedAt={selectedItem.updatedAt}
                />
              </div>
            )}
          </form>
        )}

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-850 border-t border-slate-800 flex items-center justify-between w-full">
          {/* Delete Button */}
          {selectedItem && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          )}

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-750 text-slate-300 rounded-xl transition-colors border border-slate-750 cursor-pointer"
            >
              {isPublished ? "Close" : "Cancel"}
            </button>

            {isPublished ? (
              <button
                type="button"
                onClick={handleDuplicateAction}
                disabled={loading}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl shadow-md transition-all duration-200 cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                {loading ? "Duplicating..." : "Duplicate as Draft"}
              </button>
            ) : (
              <>
                {selectedItem && (
                  <PublishActionButton {...publishAction} loading={loading} />
                )}
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-5 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800/40 text-slate-950 disabled:text-slate-500 rounded-xl transition-all duration-200 cursor-pointer"
                >
                  {loading ? "Saving..." : selectedItem ? "Save Changes" : "Schedule Post"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};