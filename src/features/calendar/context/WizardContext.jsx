import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import { WizardSteps, createInitialWizardState } from "../constants/aiPostCreator";
import { validateWizardStep } from "../utils/wizardValidators";
import { useSettings } from "@/features/settings/hooks/useSettings";

const WizardContext = createContext(null);

export const WizardProvider = ({ children, onSuccessCompletion, onClose, initialDate }) => {
    const { settings } = useSettings();
    const [currentStep, setCurrentStep] = useState(WizardSteps.CREATE_METHOD);
    const [wizardData, setWizardData] = useState(() => {
        const state = createInitialWizardState(settings);
        if (initialDate) {
            state.schedule.scheduledAt = new Date(initialDate).toISOString();
        }
        return state;
    });
    const [validationErrors, setValidationErrors] = useState({});
    const [isApiLoading, setIsApiLoading] = useState(false);
    const [isWizardDirty, setIsWizardDirty] = useState(false);
    const generationStartedRef = useRef(false);

    // Dynamic state resets
    const resetWizard = useCallback(() => {
        setWizardData(createInitialWizardState(settings));
        setCurrentStep(WizardSteps.CREATE_METHOD);
        setValidationErrors({});
        setIsApiLoading(false);
        setIsWizardDirty(false);
        generationStartedRef.current = false;
    }, [settings]);

    // Helper wrapper for mutations
    const updateWizardSegment = useCallback((segment, fields) => {
        setWizardData((prev) => ({
            ...prev,
            [segment]: {
                ...prev[segment],
                ...fields
            }
        }));
        setValidationErrors({});
    }, []);

    // Explicit domain setters
    const setCreationMode = useCallback((mode) => {
        updateWizardSegment("creation", { mode });
    }, [updateWizardSegment]);

    const setContentId = useCallback((contentId) => {
        updateWizardSegment("creation", { contentId });
    }, [updateWizardSegment]);

    const setContent = useCallback((fields) => {
        updateWizardSegment("content", fields);
    }, [updateWizardSegment]);

    const setAdvancedContent = useCallback((fields) => {
        setWizardData((prev) => ({
            ...prev,
            content: {
                ...prev.content,
                advanced: {
                    ...prev.content.advanced,
                    ...fields
                }
            }
        }));
    }, []);

    const setGeneratedFields = useCallback((generationFields, mediaFields = {}) => {
        if (currentStep === WizardSteps.REVIEW || currentStep === WizardSteps.SCHEDULE) {
            setIsWizardDirty(true);
        }
        setWizardData((prev) => ({
            ...prev,
            generated: {
                ...prev.generated,
                generation: {
                    ...prev.generated.generation,
                    ...generationFields
                },
                media: {
                    ...prev.generated.media,
                    ...mediaFields
                }
            }
        }));
    }, [currentStep]);

    const setSchedule = useCallback((fields) => {
        updateWizardSegment("schedule", fields);
    }, [updateWizardSegment]);

    const goNext = useCallback(() => {
        const check = validateWizardStep(currentStep, wizardData);
        if (!check.isValid) {
            setValidationErrors(check.errors);
            return false;
        }

        switch (currentStep) {
            case WizardSteps.CREATE_METHOD:
                if (wizardData.creation.mode === "Manual") {
                    setCurrentStep(WizardSteps.REVIEW);
                } else {
                    setCurrentStep(WizardSteps.CONTENT_SETTINGS);
                }
                break;

            case WizardSteps.CONTENT_SETTINGS:
                setCurrentStep(WizardSteps.GENERATING);
                break;

            case WizardSteps.GENERATING:
                setCurrentStep(WizardSteps.REVIEW);
                break;

            case WizardSteps.REVIEW:
                setCurrentStep(WizardSteps.SCHEDULE);
                break;

            case WizardSteps.SCHEDULE:
                if (wizardData.schedule.publishMode === "NOW") {
                    setCurrentStep(WizardSteps.PUBLISHING);
                } else {
                    onSuccessCompletion?.(wizardData);
                    setCurrentStep(WizardSteps.COMPLETE);
                }
                break;

            case WizardSteps.PUBLISHING:
                onSuccessCompletion?.(wizardData);
                setCurrentStep(WizardSteps.COMPLETE);
                break;

            default:
                break;
        }
        return true;
    }, [currentStep, wizardData, onSuccessCompletion]);

    const goBack = useCallback(() => {
        setValidationErrors({});
        switch (currentStep) {
            case WizardSteps.CONTENT_SETTINGS:
                setCurrentStep(WizardSteps.CREATE_METHOD);
                break;

            case WizardSteps.REVIEW:
                if (wizardData.creation.mode === "Manual") {
                    setCurrentStep(WizardSteps.CREATE_METHOD);
                } else {
                    setCurrentStep(WizardSteps.CONTENT_SETTINGS);
                }
                break;

            case WizardSteps.SCHEDULE:
                setCurrentStep(WizardSteps.REVIEW);
                break;

            default:
                break;
        }
    }, [currentStep, wizardData.creation.mode]);

    return (
        <WizardContext.Provider value={{
            currentStep,
            wizardData,
            validationErrors,
            isApiLoading,
            setIsApiLoading,
            isWizardDirty,
            generationStartedRef,
            setCurrentStep,
            setCreationMode,
            setContentId,
            setContent,
            setAdvancedContent,
            setGeneratedFields,
            setSchedule,
            resetWizard,
            goNext,
            goBack,
            onClose
        }}>
            {children}
        </WizardContext.Provider>
    );
}

export const useWizard = () => {
    const context = useContext(WizardContext);
    if (!context) {
        throw new Error("useWizard context parameter must be consumer enclosed within a WizardProvider hierarchy node.");
    }
    return context;
};
