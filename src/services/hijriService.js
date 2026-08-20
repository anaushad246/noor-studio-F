import { convertToHijri } from "../utils/hijri";

export class HijriService {
  /**
   * Calculates formatted Hijri date applying user's hijriAdjustment offset.
   * @param {Date|string} dateObj
   * @param {number} hijriAdjustment
   */
  static getHijriDate(dateObj = new Date(), hijriAdjustment = 0) {
    return convertToHijri(dateObj, hijriAdjustment);
  }
}
