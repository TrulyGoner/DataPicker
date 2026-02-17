import React, { useState } from 'react';
import styles from './TimePicker.module.css';
import type { TimePickerProps } from '../../shared/types';
import { HOURS_MIN, HOURS_MAX, MINUTES_MIN, MINUTES_MAX } from '../../shared/constants/uiConstants';
import { clampTime } from '../../shared/utils/dateUtils';

export const TimePicker = ({ value, onChange }: TimePickerProps) => {
  const hours = value ? String(value.getHours()).padStart(2, '0') : '00';
  const minutes = value ? String(value.getMinutes()).padStart(2, '0') : '00';

  const [h, setH] = useState(hours);
  const [m, setM] = useState(minutes);

  const handleHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (val === '') val = '0';
    const num = parseInt(val) || 0;
    setH(clampTime(num, HOURS_MIN, HOURS_MAX));
  };

  const handleMinuteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (val === '') val = '0';
    const num = parseInt(val) || 0;
    setM(clampTime(num, MINUTES_MIN, MINUTES_MAX));
  };

  React.useEffect(() => {
    const date = value ? new Date(value) : new Date();
    date.setHours(parseInt(h), parseInt(m));
    onChange(date);
  }, [h, m]);

  return (
    <div className={styles.timePicker}>
      <h3 className={styles.title}>Выбрать время</h3>
      
      <div className={styles.inputGroup}>
        <div className={styles.timeInput}>
          <label htmlFor="hours">Часы</label>
          <input
            id="hours"
            type="number"
            min={HOURS_MIN}
            max={HOURS_MAX}
            value={h}
            onChange={handleHourChange}
          />
        </div>
        <span className={styles.separator}>:</span>
        <div className={styles.timeInput}>
          <label htmlFor="minutes">Минуты</label>
          <input
            id="minutes"
            type="number"
            min={MINUTES_MIN}
            max={MINUTES_MAX}
            value={m}
            onChange={handleMinuteChange}
          />
        </div>
      </div>
    </div>
  );
};
