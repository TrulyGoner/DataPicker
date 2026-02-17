export type DatePickerMode = 'date' | 'time' | 'datetime';

export interface DatePickerProps {
  mode?: DatePickerMode;
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
}

export interface CalendarProps {
  value: Date | null;
  onChange: (date: Date) => void;
  onClose: () => void;
  minDate?: Date;
  maxDate?: Date;
}

export interface TimePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  onClose: () => void;
}

export interface ModeButtonsProps {
  mode: DatePickerMode;
  onChange: (mode: DatePickerMode) => void;
  onModeChange?: () => void;
}

export interface ActionButtonsProps {
  onApply: () => void;
  onCancel: () => void;
}
