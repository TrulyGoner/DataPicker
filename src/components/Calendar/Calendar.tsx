import { useState } from 'react';
import styles from './Calendar.module.css';
import { MONTH_NAMES, DAY_NAMES } from '../../shared/constants/dateConstants';
import { getCalendarData, getPreviousMonthDays, isToday as dateUtilsIsToday, isSelected as dateUtilsIsSelected, isDateDisabled } from '../../shared/utils/dateUtils';
import type { CalendarProps } from '../../shared/types';

export const Calendar = ({ value, onChange, onClose, minDate, maxDate }: CalendarProps) => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(value || today);
  
  const calendarData = getCalendarData(currentDate);
  const { year, month, daysInMonth, startingDayOfWeek } = calendarData;

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
  };

  const checkIsToday = (day: number) => {
    if (day <= 0) return false;
    return dateUtilsIsToday(day, month, year);
  };

  const checkIsSelected = (day: number) => {
    if (day <= 0) return false;
    return dateUtilsIsSelected(day, month, year, value);
  };

  const checkIsDisabled = (day: number) => {
    return isDateDisabled(year, month, day, minDate, maxDate);
  };

  const days: (number | null)[] = [];

  const prevMonthDays = getPreviousMonthDays(year, month, startingDayOfWeek);
  days.push(...prevMonthDays);

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  const selectDay = (dayNum: number) => {
    const selectedDate = new Date(year, month, dayNum);
    if (minDate && selectedDate < minDate) return;
    if (maxDate && selectedDate > maxDate) return;
    onChange(selectedDate);
    onClose();
  };

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button onClick={prevMonth} className={styles.navButton} aria-label="Предыдущий месяц">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <h2 className={styles.title}>{MONTH_NAMES[month]} {year}</h2>
        <button onClick={nextMonth} className={styles.navButton} aria-label="Следующий месяц">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <div className={styles.weekDays}>
        {DAY_NAMES.map((day) => (
          <div key={day} className={styles.weekDay}>
            {day}
          </div>
        ))}
      </div>

      <div className={styles.daysGrid}>
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => day !== null && day > 0 && selectDay(day)}
            disabled={day === null || (day > 0 && checkIsDisabled(day))}
            className={`${styles.day} ${day !== null && day <= 0 ? styles.prevMonth : ''} ${day !== null && checkIsToday(day) ? styles.today : ''} ${day !== null && checkIsSelected(day) ? styles.selected : ''}`}
          >
            {day === null ? '' : day < 0 ? -day : day}
          </button>
        ))}
      </div>
    </div>
  );
};
