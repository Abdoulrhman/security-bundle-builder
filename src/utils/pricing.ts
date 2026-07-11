import type { Product, QuantityMap } from "../types";

export const SHIPPING_COMPARE_AT = 5.99;
export const SHIPPING_PRICE = 0; // "Fast Shipping — FREE"

export function qtyKey(productId: string, variantId: string): string {
  return `${productId}:${variantId}`;
}

export function getQuantity(
  quantities: QuantityMap,
  productId: string,
  variantId: string
): number {
  return quantities[qtyKey(productId, variantId)] ?? 0;
}

/** Total distinct products with at least one variant selected, for a given step. */
export function countSelectedInStep(
  products: Product[],
  quantities: QuantityMap,
  step: number
): number {
  return products.filter((p) => {
    if (p.step !== step) return false;
    const variants = p.variants?.length ? p.variants : [{ id: p.id }];
    return variants.some(
      (v) => getQuantity(quantities, p.id, v.id ?? p.id) > 0
    );
  }).length;
}

export interface LineItem {
  product: Product;
  variantId: string;
  variantLabel?: string;
  quantity: number;
  unitPrice: number;
  unitCompareAt?: number;
  lineTotal: number;
  lineCompareAtTotal?: number;
}

/** Every variant (across every product) with quantity > 0, flattened for the review panel. */
export function getLineItems(
  products: Product[],
  quantities: QuantityMap
): LineItem[] {
  const items: LineItem[] = [];
  for (const p of products) {
    const variants = p.variants?.length ? p.variants : [{ id: p.id, label: undefined }];
    for (const v of variants) {
      const variantId = v.id ?? p.id;
      const quantity = getQuantity(quantities, p.id, variantId);
      if (quantity <= 0) continue;

      // Some products have bundle-style per-quantity pricing (e.g. buying 2
      // together costs less than 2x the single-unit price). Fall back to
      // plain unitPrice * quantity when no override exists for this qty.
      const lineTotal =
        p.priceAtQty?.[quantity] ?? +(p.price * quantity).toFixed(2);
      const lineCompareAtTotal = p.compareAtPriceAtQty?.[quantity]
        ?? (p.compareAtPrice ? +(p.compareAtPrice * quantity).toFixed(2) : undefined);

      items.push({
        product: p,
        variantId,
        variantLabel: p.variants?.length ? v.label : undefined,
        quantity,
        unitPrice: p.price,
        unitCompareAt: p.compareAtPrice,
        lineTotal,
        lineCompareAtTotal,
      });
    }
  }
  return items;
}

export interface OrderSummary {
  subtotal: number;
  compareAtSubtotal: number;
  shipping: number;
  shippingCompareAt: number;
  total: number;
  compareAtTotal: number;
  savings: number;
}

export function calculateSummary(lineItems: LineItem[]): OrderSummary {
  const subtotal = +lineItems
    .reduce((sum, i) => sum + i.lineTotal, 0)
    .toFixed(2);
  const compareAtSubtotal = +lineItems
    .reduce((sum, i) => sum + (i.lineCompareAtTotal ?? i.lineTotal), 0)
    .toFixed(2);

  const shipping = SHIPPING_PRICE;
  const shippingCompareAt = SHIPPING_COMPARE_AT;

  // The big strikethrough total compares against the product subtotal only —
  // shipping's own compare-at is shown on its own row, not folded into the
  // headline "compare at" figure (matches the design's $238.81 vs $244.80).
  const total = +(subtotal + shipping).toFixed(2);
  const compareAtTotal = +compareAtSubtotal.toFixed(2);
  const savings = +(compareAtTotal - subtotal).toFixed(2);

  return {
    subtotal,
    compareAtSubtotal,
    shipping,
    shippingCompareAt,
    total,
    compareAtTotal,
    savings,
  };
}

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
