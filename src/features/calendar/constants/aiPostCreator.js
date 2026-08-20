/**
 * AI Post Creator Finite State Machine States Definition
 * Frozen Spec v1 Compliant
 */
export const WizardSteps = {
    CREATE_METHOD: "CREATE_METHOD",       // Selection Arena (AI vs Manual)
    CONTENT_SETTINGS: "CONTENT_SETTINGS", // Target Parameters & Presets Form
    GENERATING: "GENERATING",             // Non-blocking processing animation
    REVIEW: "REVIEW",                     // The Human Approval Layer (Split Canvas Editor)
    SCHEDULE: "SCHEDULE",                 // Content Checkout Engine
    PUBLISHING: "PUBLISHING",             // Transient execution container for Publish Now
    COMPLETE: "COMPLETE"                  // Syncs asset data payload to Gregorian-Hijri layout board
};

/**
 * Bounded Contexts Constants Matrix Map
 */
export const BoundedContexts = {
    CONTENT_CREATION: "Content Creation",
    CONTENT_REVIEW: "Content Review / Human Approval Layer",
    CONTENT_SCHEDULING: "Content Scheduling",
    PUBLISHING: "Publishing Workflow Node"
};

/**
 * Presets Configuration Properties
 */
export const ContentPresets = {
    QURAN: "Quran",
    HADITH: "Hadith",
    FRIDAY_REMINDER: "Friday Reminder",
    DUA: "Dua",
    CUSTOM: "Custom"
};

import { CONTENT_ACTIONS } from "@/constants/content";

/**
 * Initial State Tree Factory for Wizard Data Isolation
 */
export const createInitialWizardState = (userSettings = null) => {
    const defaultPlatform = userSettings?.publishing?.defaults?.platform || "facebook";
    const defaultLanguage = userSettings?.ai?.outputLanguage || "English";
    const defaultTone = userSettings?.ai?.defaultTone || "Friendly & Inspiring";

    return {
        creation: {
            mode: null, // "AI" | "Manual"
            contentId: null
        },
        content: {
            preset: ContentPresets.CUSTOM,
            topic: "",
            platform: defaultPlatform,
            language: defaultLanguage,
            advanced: {
                audience: "General Muslims",
                tone: defaultTone,
                category: "Quran Reflection"
            }
        },
        media: {
            source: "AI", // "AI" | "Upload" | "Library" | "Later"
            style: "Modern Minimal",
            ratio: "1:1",
            generateAltText: true
        },
        generated: {
            generation: {
                title: "",
                caption: "",
                hashtags: ""
            },
            media: {
                url: null,
                altText: ""
            },
            warnings: [],
            metadata: {
                suggestedPostingTime: null,
                safetyScore: 1.0
            }
        },
        schedule: {
            action: CONTENT_ACTIONS.SAVE,
            scheduledAt: "", // ISO timestamp string
            useAiSuggestion: false
        }
    };
};
