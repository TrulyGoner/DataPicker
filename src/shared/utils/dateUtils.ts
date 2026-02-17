export const getCalendarData = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  let startingDayOfWeek = firstDay.getDay() - 1;
  if (startingDayOfWeek < 0) startingDayOfWeek = 6;

  return { year, month, daysInMonth, startingDayOfWeek };
};

export const getPreviousMonthDays = (year: number, month: number, startingDayOfWeek: number): number[] => {
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  const days: number[] = [];
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    days.push(-(prevMonthLastDay - i));
  }
  return days;
};

export const isToday = (day: number, month: number, year: number): boolean => {
  if (day <= 0) return false;
  const today = new Date();
  return (
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear()
  );
};

export const isSelected = (day: number, month: number, year: number, selectedDate: Date | null): boolean => {
  if (day <= 0 || !selectedDate) return false;
  return (
    day === selectedDate.getDate() &&
    month === selectedDate.getMonth() &&
    year === selectedDate.getFullYear()
  );
};

export const isDateDisabled = (year: number, month: number, day: number, minDate?: Date, maxDate?: Date): boolean => {
  const date = new Date(year, month, day);
  if (minDate && date < minDate) return true;
  if (maxDate && date > maxDate) return true;
  return false;
};

export const clampTime = (value: number, min: number, max: number): string => {
  const clamped = Math.min(Math.max(value, min), max);
  return String(clamped).padStart(2, '0');
};
