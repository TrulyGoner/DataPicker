import styles from './ActionButtons.module.css';

interface ActionButtonsProps {
  onApply: () => void;
  onCancel: () => void;
}

export const ActionButtons = ({ onApply, onCancel }: ActionButtonsProps) => {
  return (
    <div className={styles.footer}>
      <button className={styles.cancelBtn} onClick={onCancel}>Отмена</button>
      <button className={styles.applyBtn} onClick={onApply}>Применить</button>
    </div>
  );
};
