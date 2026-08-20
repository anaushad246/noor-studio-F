import { useState, useCallback } from "react";
import { generateContent } from "@/api/ai.api";
import { PLATFORMS, LANGUAGES } from "@/constants/content";

export const useAI = () => {
  const [wizardConfig, setWizardConfig] = useState({
    topic: "",
    platform: PLATFORMS.INSTAGRAM,
    audience: "General Muslims",
    tone: "Friendly & Inspiring",
    language: LANGUAGES.ENGLISH,
    category: "Quranic Reflection",
    includeCTA: true
  });

  // Separate Server State
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Separate UI State
  const [copied, setCopied] = useState(false);

  const selectPreset = useCallback((preset) => {
    setWizardConfig((prev) => ({ ...prev, topic: preset.topic }));
  }, []);

  const inputChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setWizardConfig((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }, []);

  const generate = useCallback(async () => {
    if (!wizardConfig.topic.trim()) return;

    setLoading(true);
    setAiResponse(null);
    setError("");

    try {
      const response = await generateContent(wizardConfig);
      if (response?.success && response?.data) {
        setAiResponse(response.data);
        return response.data;
      } else {
        setError("Could not parse suggestion layout tokens from response payload.");
      }
    } catch (err) {
      console.error("OpenRouter Wizard Error:", err);
      setError(err?.message || "Failed to communicate with system nodes.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [wizardConfig]);

  const copy = useCallback(() => {
    if (!aiResponse?.caption) return;
    const fullContent = `Title: ${aiResponse.suggestedTitle}\n\n${
      aiResponse.caption
    }\n\n${aiResponse.tags.map((t) => `#${t}`).join(" ")}`;
    navigator.clipboard.writeText(fullContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [aiResponse]);

  return {
    wizardConfig,
    setWizardConfig,
    aiResponse,
    loading,
    error,
    copied,
    actions: {
      selectPreset,
      inputChange,
      generate,
      copy,
    },
  };
};

export default useAI;
