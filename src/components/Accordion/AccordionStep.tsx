import type { ReactNode } from "react";
import type { StepMeta } from "../../types";
import { useSystem } from "../../context/SystemContext";
import { countSelectedInStep } from "../../utils/pricing";
import styles from "./AccordionStep.module.css";

interface Props {
  meta: StepMeta;
  children: ReactNode;
}

export function AccordionStep({ meta, children }: Props) {
  const { activeStep, setActiveStep, products, quantities } = useSystem();
  const isOpen = activeStep === meta.step;
  const selectedCount = countSelectedInStep(products, quantities, meta.step);

  return (
    <div className={styles.step}>
      {isOpen ? (
        <div className={styles.openContainer}>
          <p className={styles.eyebrow}>STEP {meta.step} OF 4</p>

          <div className={styles.openBody}>
            <button
              type="button"
              className={styles.openHeader}
              onClick={() => setActiveStep(meta.step)}
              aria-expanded={true}
            >
              <span className={styles.icon}>{meta.icon}</span>
              <span className={styles.title}>{meta.title}</span>
              <span className={styles.state}>
                <span>{selectedCount} selected</span>
                <span className={styles.chevron}>▲</span>
              </span>
            </button>

            {children}

            {meta.nextLabel && (
              <button
                type="button"
                className={styles.next}
                onClick={() => setActiveStep(meta.step + 1)}
              >
                {meta.nextLabel}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.closedWrapper}>
          <p className={styles.eyebrow}>STEP {meta.step} OF 4</p>
          <button
            type="button"
            className={styles.closedHeader}
            onClick={() => setActiveStep(meta.step)}
            aria-expanded={false}
          >
            <span className={styles.icon}>{meta.icon}</span>
            <span className={styles.title}>{meta.title}</span>
            <span className={styles.chevron}>▼</span>
          </button>
        </div>
      )}
    </div>
  );
}
