export const DATE_LOCALE = 'ru-RU';
export const DATE_FORMAT_OPTIONS = {
  year: 'numeric' as const,
  month: '2-digit' as const,
  day: '2-digit' as const,
};
export const TIME_FORMAT_OPTIONS = {
  hour: '2-digit' as const,
  minute: '2-digit' as const,
  hour12: false as const,
};

export const UI_GAP = '0.75rem';
export const UI_PADDING = '0.75rem 1rem';
export const BORDER_RADIUS = '6px';
export const ICON_SIZE = 20;

export const HOURS_MIN = 0;
export const HOURS_MAX = 23;
export const MINUTES_MIN = 0;
export const MINUTES_MAX = 59;
