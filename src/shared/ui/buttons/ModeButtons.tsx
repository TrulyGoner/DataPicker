import styles from './ModeButtons.module.css';
import type { DatePickerMode, ModeButtonsProps } from '../../../shared/types';
import { getModeName } from '../../../shared/utils/dateFormatters';

const modes: DatePickerMode[] = ['date', 'time', 'datetime'];

export const ModeButtons = ({ mode, onChange, onModeChange }: ModeButtonsProps) => {
  const handleModeChange = (newMode: DatePickerMode) => {
    onChange(newMode);
    onModeChange?.();
  };

  return (
    <div className={styles.modeSelector}>
      {modes.map((m) => (
        <button
          key={m}
          onClick={() => handleModeChange(m)}
          className={`${styles.modeButton} ${mode === m ? styles.active : ''}`}
        >
          {getModeName(m)}
        </button>
      ))}
    </div>
  );
};
