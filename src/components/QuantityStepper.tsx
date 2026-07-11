import styles from "./QuantityStepper.module.css";

interface Props {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: "md" | "sm";
  disabled?: boolean;
}

export function QuantityStepper({
  quantity,
  onIncrement,
  onDecrement,
  size = "md",
  disabled = false,
}: Props) {
  return (
    <div className={`${styles.stepper} ${size === "sm" ? styles.sm : ""}`}>
      <button
        type="button"
        className={styles.btn}
        onClick={onDecrement}
        disabled={disabled || quantity <= 0}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={styles.value}>{quantity}</span>
      <button
        type="button"
        className={styles.btn}
        onClick={onIncrement}
        disabled={disabled}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
