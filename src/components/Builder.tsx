import { STEPS } from "../data/steps";
import { useSystem } from "../context/SystemContext";
import { AccordionStep } from "./Accordion/AccordionStep";
import { ProductCardGrid } from "./ProductCard/ProductCardGrid";
import styles from "./Builder.module.css";

export function Builder() {
  const { products } = useSystem();

  return (
    <div className={styles.builder}>
      {STEPS.map((meta) => (
        <AccordionStep key={meta.step} meta={meta}>
          <ProductCardGrid products={products} step={meta.step} />
        </AccordionStep>
      ))}
    </div>
  );
}
