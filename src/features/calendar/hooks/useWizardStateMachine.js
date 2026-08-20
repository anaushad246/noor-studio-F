import { useState, useCallback } from "react";
import { WizardSteps, createInitialWizardState } from "../constants/aiPostCreator";
import { validateWizardStep } from "../utils/wizardValidators";

/**
 * Premium Decentralized FSM Orchestrator React Hook Hook Node
 * Strictly Pure JS/JSX Engine Architecture Compatible
 */
export const useWizardStateMachine = (onSuccessCompletion) => {
    const [currentStep, setCurrentStep] = useState(WizardSteps.CREATE_METHOD);
    const [wizardData, setWizardData] = useState(createInitialWizardState());
    const [validationErrors, setValidationErrors] = useState({});

    // Unified Object Node State Modifier Strategy
    const updateWizardSegment = useCallback((segment, fields) => {
        setWizardData((prev) => ({
            ...prev,
            [segment]: {
                ...prev[segment],
                ...fields
            }
        }));
        // Clean error logs for updated inputs automatically
        setValidationErrors({});
    }, []);

    // Explicit Deep Nested Modifier Hook for Advanced Folder Accordions
    const updateContentAdvancedFields = useCallback((fields) => {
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

    // Forward Direction State Machine Engine Handlers
    const transitionForward = useCallback(() => {
        const check = validateWizardStep(currentStep, wizardData);
        if (!check.isValid) {
            setValidationErrors(check.errors);
            return false;
        }

        switch (currentStep) {
            case WizardSteps.CREATE_METHOD:
                if (wizardData.creation.mode === "Manual") {
                    // Bypass standard processing streams loops into manual creation pipeline node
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
                if (wizardData.schedule.publishNow) {
                    setCurrentStep(WizardSteps.PUBLISHING);
                } else {
                    // Safe direct closing synchronization
                    onSuccessCompletion(wizardData);
                    setCurrentStep(WizardSteps.COMPLETE);
                }
                break;

            case WizardSteps.PUBLISHING:
                onSuccessCompletion(wizardData);
                setCurrentStep(WizardSteps.COMPLETE);
                break;

            default:
                break;
        }
        return true;
    }, [currentStep, wizardData, onSuccessCompletion]);

    // Retractive / Rollback Safe Navigation Pipelines Constraints Matrix
    const transitionBackward = useCallback(() => {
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
                // Exception Safety Rule: GENERATING or PUBLISHING transitions are immutable locks.
                break;
        }
    }, [currentStep, wizardData.creation.mode]);

    // Draft Resiliency Recovery Actions Module Handler
    const hydrateRecoveredDraft = useCallback((savedDraftData) => {
        if (savedDraftData) {
            setWizardData(savedDraftData);
            setCurrentStep(WizardSteps.CONTENT_SETTINGS);
        }
    }, []);

    return {
        currentStep,
        wizardData,
        validationErrors,
        updateWizardSegment,
        updateContentAdvancedFields,
        transitionForward,
        transitionBackward,
        hydrateRecoveredDraft,
        setStepExplicitly: setCurrentStep // Admin or API Override Capability safe injection hook
    };
};
