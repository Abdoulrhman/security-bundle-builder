import { useMemo, useState } from "react";
import { useSystem } from "../../context/SystemContext";
import { formatPrice, SHIPPING_COMPARE_AT } from "../../utils/pricing";
import { ReviewLineItem } from "./ReviewLineItem";
import styles from "./ReviewPanel.module.css";
import priceStyles from "../Price.module.css";
import satisfactionSvg from "../../assets/icons/Satisfaction.svg";
import iconDelivery from "../../assets/icons/icon-delivery.svg";
import iconCamPlan from "../../assets/icons/icon-cam-plan.svg";

const CATEGORY_LABELS: Record<string, string> = {
  cameras: "Cameras",
  sensors: "Sensors",
  accessories: "Accessories",
  plan: "Plan",
};

const CATEGORY_ORDER = ["cameras", "sensors", "accessories", "plan"];

export function ReviewPanel() {
  const { lineItems, summary, saveForLater, justSaved } = useSystem();
  const [checkoutClicked, setCheckoutClicked] = useState(false);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof lineItems> = {};
    for (const item of lineItems) {
      const cat = item.product.category;
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    }
    return groups;
  }, [lineItems]);

  return (
    <aside className={styles.panel}>
      <div className={styles.mainCol}>
        {/* Frame 550 — eyebrow */}
        <div className={styles.eyebrowRow}>
          <p className={styles.eyebrow}>Review</p>
        </div>

        <div className={styles.body}>
          {/* Frame 4491 — heading */}
          <div className={styles.headingSection}>
            <h2 className={styles.title}>Your security system</h2>
            <p className={styles.subtitle}>
              Review your personalized protection system designed to keep what
              matters most safe.
            </p>
          </div>

          {/* Frame 4489 — line items */}
          {lineItems.length === 0 ? (
            <p className={styles.empty}>
              Your system is empty. Add products to see them here.
            </p>
          ) : (
            <div className={styles.lineItems}>
              {CATEGORY_ORDER.filter((cat) => grouped[cat]?.length).map((cat) => (
                <div key={cat} className={styles.category}>
                  <p className={styles.categoryLabel}>{CATEGORY_LABELS[cat]}</p>
                  <ul className={styles.lineList}>
                    {grouped[cat].map((item) => (
                      <ReviewLineItem key={`${item.product.id}:${item.variantId}`} item={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Shipping row */}
          <div className={styles.shippingRow}>
            <div className={styles.shippingInner}>
              <div className={styles.shippingLeft}>
                <img src={iconDelivery} alt="delivery" className={styles.shippingIcon} />
                <span className={styles.shippingName}>Fast Shipping</span>
              </div>
              <div className={styles.shippingPrice}>
                <span className={priceStyles.compare}>{formatPrice(SHIPPING_COMPARE_AT)}</span>
                <span className={priceStyles.activeFree}>FREE</span>
              </div>
            </div>
          </div>

          {/* Frame 1733 — guarantee + totals + actions */}
          <div className={styles.bottomSection}>
            {/* Frame 1420 — badge + pricing */}
            <div className={styles.guarantee}>
              <img src={satisfactionSvg} alt="100% Wyze guarantee" className={styles.guaranteeBadge} />
              <div className={styles.guaranteePricing}>
                <span className={styles.financing}>
                  as low as ${(summary.total / 12).toFixed(2)}/mo
                </span>
                <div className={styles.totalsPrices}>
                  <span className={styles.comparePrice}>{formatPrice(summary.compareAtTotal)}</span>
                  <span className={styles.totalValue}>{formatPrice(summary.total)}</span>
                </div>
              </div>
            </div>

            {/* Frame 4490 — actions */}
            <div className={styles.actions}>
              {summary.savings > 0 && (
                <p className={styles.savings}>
                  Congrats! You're saving {formatPrice(summary.savings)} on your security bundle!
                </p>
              )}
              <button
                type="button"
                className={styles.checkoutBtn}
                onClick={() => setCheckoutClicked(true)}
              >
                Checkout
              </button>
              {checkoutClicked && (
                <p className={styles.checkoutConfirm} role="status">
                  This is a prototype — checkout isn't wired up, but your order
                  would total {formatPrice(summary.total)}.
                </p>
              )}
              <button type="button" className={styles.saveLink} onClick={saveForLater}>
                {justSaved ? "Saved!" : "Save my system for later"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.sideCol} />
    </aside>
  );
}
