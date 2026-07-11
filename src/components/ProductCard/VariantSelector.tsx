import type { Variant } from "../../types";
import styles from "./VariantSelector.module.css";

interface Props {
  variants: Variant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({ variants, activeVariantId, onSelect }: Props) {
  return (
    <div className={styles.selector} role="group" aria-label="Choose a color">
      {variants.map((v) => (
        <button
          key={v.id}
          type="button"
          className={styles.chip}
          onClick={() => onSelect(v.id)}
          aria-pressed={v.id === activeVariantId}
        >
          <span className={styles.swatch} style={{ backgroundColor: v.swatch }} />
          {v.label}
        </button>
      ))}
    </div>
  );
}
