import { WizardSteps } from "../constants/aiPostCreator";

/**
 * Intelligent Structural Model Validation Node
 * Frozen Spec Compliance Check
 */
export const validateWizardStep = (step, wizardData) => {
    const errors = {};

    switch (step) {
        case WizardSteps.CREATE_METHOD:
            if (!wizardData.creation.mode) {
                errors.mode = "Please select a content generation method to proceed.";
            }
            break;

        case WizardSteps.CONTENT_SETTINGS:
            if (!wizardData.content.topic || wizardData.content.topic.trim().length < 5) {
                errors.topic = "Topic input parameters require a minimum length of 5 descriptive characters.";
            }
            if (!wizardData.content.platform) {
                errors.platform = "Target destination social platform context is mandatory.";
            }
            break;

        case WizardSteps.REVIEW:
            // Instagram strict format constraints validation rules mapping
            if (wizardData.content.platform === "Instagram" && wizardData.media.source === "Later") {
                errors.media = "Instagram channels strictly mandate immediate media pairing content types layout constraints.";
            }
            if (!wizardData.generated.generation.caption || wizardData.generated.generation.caption.trim() === "") {
                errors.caption = "Human Approval Layer text workspace caption field container cannot be left blank.";
            }
            break;

        case WizardSteps.SCHEDULE:
            if (wizardData.schedule.publishMode === "SCHEDULED" && !wizardData.schedule.useAiSuggestion && !wizardData.schedule.scheduledAt) {
                errors.date = "Please provide an explicit calendar schedule timestamp value or toggle AI Suggested Time option.";
            }
            break;

        default:
            break;
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};
