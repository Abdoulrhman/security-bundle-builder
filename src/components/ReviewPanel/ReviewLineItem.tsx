import type { LineItem } from "../../utils/pricing";
import { formatPrice } from "../../utils/pricing";
import { QuantityStepper } from "../QuantityStepper";
import { useSystem } from "../../context/SystemContext";
import styles from "./ReviewLineItem.module.css";
import priceStyles from "../Price.module.css";
import iconCamPlan from "../../assets/icons/icon-cam-plan.svg";

interface Props {
  item: LineItem;
}

export function ReviewLineItem({ item }: Props) {
  const { incrementQuantity, decrementQuantity } = useSystem();
  const { product, variantId, variantLabel, quantity, lineTotal, lineCompareAtTotal } = item;

  return (
    <li className={styles.line}>
      <img
        src={product.category === "plan" ? iconCamPlan : product.image}
        alt={product.name}
        className={product.category === "plan" ? styles.thumbPlan : styles.thumb}
      />
      <div className={styles.name}>
        {product.name}
        {variantLabel && <span className={styles.variant}> — {variantLabel}</span>}
      </div>

      {product.hasControl ? (
        <QuantityStepper
          size="sm"
          quantity={quantity}
          onIncrement={() => incrementQuantity(product.id, variantId)}
          onDecrement={() => decrementQuantity(product.id, variantId)}
        />
      ) : (
        <span className={styles.spacer} />
      )}

      <div className={styles.price}>
        {lineCompareAtTotal !== undefined && lineCompareAtTotal !== lineTotal && (
          <span className={priceStyles.compare}>{formatPrice(lineCompareAtTotal)}</span>
        )}
        <span className={product.isFree ? priceStyles.activeFree : priceStyles.activeAccent}>
          {product.isFree ? "FREE" : formatPrice(lineTotal)}
          {product.priceSuffix ?? ""}
        </span>
      </div>
    </li>
  );
}
