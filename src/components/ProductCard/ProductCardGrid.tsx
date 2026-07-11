import type { Product } from "../../types";
import { ProductCard } from "./ProductCard";
import styles from "./ProductCard.module.css";

interface Props {
  products: Product[];
  step: number;
}

export function ProductCardGrid({ products, step }: Props) {
  const stepProducts = products.filter((p) => p.step === step);

  if (stepProducts.length === 0) {
    return <p>Nothing to configure in this step yet.</p>;
  }

  return (
    <div className={styles.grid}>
      {stepProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
