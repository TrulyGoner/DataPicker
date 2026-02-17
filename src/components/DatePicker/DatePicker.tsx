import { useState } from 'react';
import { Calendar } from '../Calendar/Calendar';
import { TimePicker } from '../TimePicker/TimePicker';
import { getModeLabel, formatDate, formatTime } from '../../shared/utils/dateFormatters';
import type { DatePickerProps } from '../../shared/types';
import styles from './DatePicker.module.css';

const CustomDatePicker = ({
  mode = 'date',
  value = null,
  onChange,
  placeholder,
  disabled = false,
  minDate,
  maxDate,
}: DatePickerProps) => {
  const [isDateOpen, setIsDateOpen] = useState(false);
  const [isTimeOpen, setIsTimeOpen] = useState(false);

  const getPlaceholder = (fieldType?: 'date' | 'time') => {
    if (mode === 'datetime' && fieldType) {
      return fieldType === 'date' ? placeholder || 'Выбрать дату' : placeholder || 'Выбрать время';
    }
    return placeholder || getModeLabel(mode);
  };

  const getDateDisplayValue = () => {
    if (!value) return '';
    return formatDate(value);
  };

  const getTimeDisplayValue = () => {
    if (!value) return '';
    return formatTime(value);
  };

  const getDisplayValue = () => {
    if (!value) return '';
    switch (mode) {
      case 'date':
        return getDateDisplayValue();
      case 'time':
        return getTimeDisplayValue();
      case 'datetime':
        return `${getDateDisplayValue()} ${getTimeDisplayValue()}`;
      default:
        return '';
    }
  };

  const handleCalendarChange = (date: Date) => {
    if (onChange) {
      if (mode === 'datetime' && value) {
        const newDate = new Date(date);
        newDate.setHours(value.getHours(), value.getMinutes());
        onChange(newDate);
      } else {
        onChange(date);
      }
    }
  };

  const handleTimeChange = (date: Date) => {
    if (onChange) {
      onChange(date);
    }
  };

  if (mode === 'datetime') {
    return (
      <div className={styles.dateTimeContainer}>
        <div className={styles.dateTimeField}>
          <div className={styles.inputWrapper}>
            <input
              type="text"
              value={getDateDisplayValue()}
              placeholder={getPlaceholder('date')}
              readOnly
              disabled={disabled}
              onClick={() => !disabled && setIsDateOpen(true)}
              className={styles.input}
            />
            <img src="/Calendar.svg" alt="calendar" className={styles.icon} />
          </div>

          {isDateOpen && (
            <>
              <div className={styles.overlay} onClick={() => setIsDateOpen(false)} />
              <div className={styles.dropdown}>
                <Calendar
                  value={value}
                  onChange={(date) => {
                    handleCalendarChange(date);
                    setIsDateOpen(false);
                  }}
                  onClose={() => setIsDateOpen(false)}
                  minDate={minDate}
                  maxDate={maxDate}
                />
              </div>
            </>
          )}
        </div>

        <div className={styles.dateTimeField}>
          <div className={styles.inputWrapper}>
            <input
              type="text"
              value={getTimeDisplayValue()}
              placeholder={getPlaceholder('time')}
              readOnly
              disabled={disabled}
              onClick={() => !disabled && setIsTimeOpen(true)}
              className={styles.input}
            />
            <img src="/clock.svg" alt="clock" className={styles.icon} />
          </div>

          {isTimeOpen && (
            <>
              <div className={styles.overlay} onClick={() => setIsTimeOpen(false)} />
              <div className={styles.dropdown}>
                <TimePicker
                  value={value}
                  onChange={handleTimeChange}
                  onClose={() => setIsTimeOpen(false)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.datePickerContainer}>
      <div className={styles.inputWrapper}>
        <input
          type="text"
          value={getDisplayValue()}
          placeholder={getPlaceholder()}
          readOnly
          disabled={disabled}
          onClick={() => !disabled && setIsDateOpen(true)}
          className={styles.input}
        />
        {mode === 'date' ? (
          <img src="/Calendar.svg" alt="calendar" className={styles.icon} />
        ) : (
          <img src="/clock.svg" alt="clock" className={styles.icon} />
        )}
      </div>

      {isDateOpen && (
        <>
          <div className={styles.overlay} onClick={() => setIsDateOpen(false)} />
          <div className={styles.dropdown}>
            {mode === 'date' && (
              <Calendar
                value={value}
                onChange={(date) => {
                  handleCalendarChange(date);
                  setIsDateOpen(false);
                }}
                onClose={() => setIsDateOpen(false)}
                minDate={minDate}
                maxDate={maxDate}
              />
            )}
            {mode === 'time' && (
              <TimePicker
                value={value}
                onChange={handleTimeChange}
                onClose={() => setIsDateOpen(false)}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CustomDatePicker;
