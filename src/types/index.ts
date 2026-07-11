// A single purchasable variant of a product (e.g. "Wyze Cam v4 — White").
// Products with no color options still get exactly one variant (id === productId).
export interface Variant {
  id: string;
  label: string; // e.g. "White", "Black" — or the product name itself if no real variants
  swatch?: string; // hex color or image url for the chip's small swatch
}

export interface Product {
  id: string;
  category: "cameras" | "sensors" | "accessories" | "plan";
  name: string;
  description?: string;
  learnMoreUrl?: string;
  image: string;
  compareAtPrice?: number; // struck-through price, omitted if no discount
  price: number; // active unit price (shown on the card at qty 1)
  compareAtPriceAtQty?: Record<number, number>; // optional per-qty compare-at override
  priceAtQty?: Record<number, number>; // optional per-qty active-price override (bundle-style pricing)
  badge?: string; // e.g. "Save 22%"
  variants?: Variant[]; // omitted/empty => no variant selector, single implicit variant
  step: 1 | 2 | 3 | 4; // which accordion step this product's card appears under
  hasControl: boolean; // false => pre-seeded review-only line, no add/stepper in the builder card
  isFree?: boolean; // e.g. Sense Hub, Fast Shipping shown as FREE
  priceSuffix?: string; // e.g. "/mo" for the plan
}

// Per-variant quantity state, keyed by `${productId}:${variantId}`
export type QuantityMap = Record<string, number>;

export interface StepMeta {
  step: 1 | 2 | 3 | 4;
  title: string;
  icon: import("react").ReactNode;
  nextLabel?: string; // "Next: Choose your sensors" etc; omitted on last step
}

export interface SystemConfig {
  quantities: QuantityMap;
  activeVariantByProduct: Record<string, string>; // productId -> currently selected variantId
  savedAt?: string;
}
