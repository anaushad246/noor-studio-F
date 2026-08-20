import { useState, useMemo } from 'react';
import { formatDateKey } from '@/utils/date';
import { HijriService } from '@/services/hijriService';
import { useSettings } from '@/features/settings/hooks/useSettings';
import { IslamicCalendarService } from '../services/islamicCalendar.service';

export const useCalendar = (initialDate = new Date()) => {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const { settings } = useSettings();
  const hijriOffset = settings.islamic?.hijriAdjustment ?? 0;
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth(); 

  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const resetToToday = () => setCurrentDate(new Date());
  
  const jumpToMonth = (monthIndex, year = currentYear) => {
    setCurrentDate(new Date(year, monthIndex, 1));
  };

  const generateMonthGrid = (contentItems = []) => {
    const safeItems = Array.isArray(contentItems) ? contentItems : [];
    
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const startOffset = firstDayOfMonth.getDay();
    const totalDaysInMonth = lastDayOfMonth.getDate();
    const gridCells = [];
    
    const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();

    // 1. Prepend padded day entries (Previous Month days)
    for (let i = startOffset - 1; i >= 0; i--) {
      const paddingDate = new Date(currentYear, currentMonth - 1, prevMonthLastDay - i, 12, 0, 0);
      const dateKey = formatDateKey(paddingDate);
      gridCells.push({
        date: paddingDate,
        dateKey,
        dayNumber: paddingDate.getDate(),
        isCurrentMonth: false,
        hijri: HijriService.getHijriDate(paddingDate, hijriOffset),
        events: safeItems.filter(item => item.scheduledDate && formatDateKey(item.scheduledDate) === dateKey)
      });
    }

    // 2. Inject current active solar month matrix
    for (let day = 1; day <= totalDaysInMonth; day++) {
      const targetDate = new Date(currentYear, currentMonth, day, 12, 0, 0);
      const dateKey = formatDateKey(targetDate);
      gridCells.push({
        date: targetDate,
        dateKey,
        dayNumber: day,
        isCurrentMonth: true,
        hijri: HijriService.getHijriDate(targetDate, hijriOffset),
        events: safeItems.filter(item => item.scheduledDate && formatDateKey(item.scheduledDate) === dateKey)
      });
    }

    // 3. Append padding buffer slots (Next Month days)
    const remainingSlots = 42 - gridCells.length;
    for (let day = 1; day <= remainingSlots; day++) {
      const futurePaddingDate = new Date(currentYear, currentMonth + 1, day, 12, 0, 0);
      const dateKey = formatDateKey(futurePaddingDate);
      gridCells.push({
        date: futurePaddingDate,
        dateKey,
        dayNumber: day,
        isCurrentMonth: false,
        hijri: HijriService.getHijriDate(futurePaddingDate, hijriOffset),
        events: safeItems.filter(item => item.scheduledDate && formatDateKey(item.scheduledDate) === dateKey)
      });
    }

    return gridCells;
  };

  const monthLabel = useMemo(() => {
    return currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  }, [currentDate]);

  // Derived Hijri Month Range via Domain Service
  const hijriMonthRange = useMemo(() => {
    return IslamicCalendarService.getHijriMonthRange(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  // Derived Context-Aware Islamic Events for Displayed Month
  const relevantIslamicEvents = useMemo(() => {
    return IslamicCalendarService.getRelevantEventsForMonth(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  return {
    currentDate,
    currentYear,
    currentMonth,
    monthLabel,
    hijriMonthRange,
    relevantIslamicEvents,
    nextMonth,
    prevMonth,
    resetToToday,
    jumpToMonth,
    generateMonthGrid
  };
};
