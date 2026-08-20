import { convertToHijri } from "@/utils/hijri";
import { ISLAMIC_EVENTS } from "@/constants/islamicEvents.constants";

/**
 * Domain Service for Islamic Calendar calculations, event filtering, and countdowns.
 */
export class IslamicCalendarService {
    /**
     * Derives human-readable Hijri month range for a Gregorian month.
     */
    static getHijriMonthRange(currentYear, currentMonth) {
        const startHijri = convertToHijri(new Date(currentYear, currentMonth, 1));
        const endHijri = convertToHijri(new Date(currentYear, currentMonth + 1, 0));

        if (startHijri.monthName === endHijri.monthName) {
            return `${startHijri.monthName} ${startHijri.year} AH`;
        }
        return `${startHijri.monthName} • ${endHijri.monthName} ${endHijri.year} AH`;
    }

    /**
     * Filters Islamic events relevant to the displayed Hijri month range.
     */
    static getRelevantEventsForMonth(currentYear, currentMonth) {
        const startHijri = convertToHijri(new Date(currentYear, currentMonth, 1));
        const endHijri = convertToHijri(new Date(currentYear, currentMonth + 1, 0));

        const activeHijriMonths = new Set([startHijri.monthName, endHijri.monthName]);

        const relevant = ISLAMIC_EVENTS.filter((evt) => activeHijriMonths.has(evt.monthName));

        // If no events fall exactly in this month, return top upcoming major milestones
        return relevant.length > 0 ? relevant : ISLAMIC_EVENTS.slice(0, 4);
    }
}
