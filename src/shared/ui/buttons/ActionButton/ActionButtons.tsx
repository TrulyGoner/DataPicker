import styles from './ActionButtons.module.css';
import type { ActionButtonsProps } from '../../../types';

export const ActionButtons = ({ onApply, onCancel }: ActionButtonsProps) => {
  return (
    <div className={styles.footer}>
      <button className={styles.cancelBtn} onClick={onCancel}>Отмена</button>
      <button className={styles.applyBtn} onClick={onApply}>Применить</button>
    </div>
  );
};
