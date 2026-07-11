import type { Product } from "../../types";
import { useSystem } from "../../context/SystemContext";
import { formatPrice } from "../../utils/pricing";
import { QuantityStepper } from "../QuantityStepper";
import { VariantSelector } from "./VariantSelector";
import styles from "./ProductCard.module.css";
import priceStyles from "../Price.module.css";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const {
    activeVariantFor,
    setActiveVariant,
    getQty,
    incrementQuantity,
    decrementQuantity,
  } = useSystem();

  const hasVariants = !!product.variants?.length;
  const activeVariantId = hasVariants
    ? activeVariantFor(product.id)
    : product.id;
  const quantity = getQty(product.id, activeVariantId);
  const isSelected = hasVariants
    ? product.variants!.some((v) => getQty(product.id, v.id) > 0)
    : quantity > 0;

  // Cards always show unit price; line totals are in the review panel
  const displayPrice = product.price;
  const displayCompareAt = product.compareAtPrice;

  return (
    <div
      data-testid={`product-card-${product.id}`}
      className={`${styles.card} ${isSelected ? styles.selected : ""}`}
    >
      <div className={styles.media}>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className={styles.body}>
        <div className={styles.nameBlock}>
          <h3 className={styles.name}>{product.name}</h3>
          {product.description && (
            <p className={styles.desc}>
              {product.description}{" "}
              {product.learnMoreUrl && (
                <a href={product.learnMoreUrl} className={styles.link}>
                  Learn More
                </a>
              )}
            </p>
          )}
        </div>

        {hasVariants && (
          <VariantSelector
            variants={product.variants!}
            activeVariantId={activeVariantId}
            onSelect={(variantId) => setActiveVariant(product.id, variantId)}
          />
        )}

        <div className={styles.footer}>
          {product.hasControl ? (
            <QuantityStepper
              quantity={quantity}
              onIncrement={() => incrementQuantity(product.id, activeVariantId)}
              onDecrement={() => decrementQuantity(product.id, activeVariantId)}
            />
          ) : (
            <span className={styles.included}>Included</span>
          )}

          <div className={styles.price}>
            {displayCompareAt !== undefined && (
              <span className={priceStyles.compareCard}>{formatPrice(displayCompareAt)}</span>
            )}
            <span className={product.isFree ? priceStyles.activeFree : priceStyles.active}>
              {product.isFree ? "FREE" : formatPrice(displayPrice)}
              {product.priceSuffix ?? ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
