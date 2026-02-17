import type { DatePickerMode } from '../types';
import { DATE_LOCALE, DATE_FORMAT_OPTIONS, TIME_FORMAT_OPTIONS } from '../constants/uiConstants';

export const getModeLabel = (mode: DatePickerMode): string => {
  const labels: Record<DatePickerMode, string> = {
    date: 'Выбрать дату',
    time: 'Выбрать время',
    datetime: 'Выбрать дату и время',
  };
  return labels[mode];
};

export const getModeName = (mode: DatePickerMode): string => {
  const names: Record<DatePickerMode, string> = {
    date: 'Дата',
    time: 'Время',
    datetime: 'Дата и время',
  };
  return names[mode];
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString(DATE_LOCALE, DATE_FORMAT_OPTIONS);
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString(DATE_LOCALE, TIME_FORMAT_OPTIONS);
};

export const formatDateTime = (date: Date): string => {
  return `${formatDate(date)} ${formatTime(date)}`;
};

export const getResultText = (mode: DatePickerMode, date: Date | null): string | null => {
  if (!date) return null;

  const results: Record<DatePickerMode, string> = {
    date: `Выбранная дата: ${formatDate(date)}`,
    time: `Выбранное время: ${formatTime(date)}`,
    datetime: `Выбрано: ${formatDateTime(date)}`,
  };
  return results[mode];
};
