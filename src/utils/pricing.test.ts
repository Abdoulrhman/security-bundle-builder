import { describe, it, expect } from "vitest";
import productsData from "../data/products.json";
import { SEED_QUANTITIES } from "../data/seed";
import { getLineItems, calculateSummary } from "./pricing";
import type { Product } from "../types";

const PRODUCTS = productsData as Product[];

describe("pricing", () => {
  it("reproduces the design's exact seeded totals", () => {
    const lineItems = getLineItems(PRODUCTS, SEED_QUANTITIES);
    const summary = calculateSummary(lineItems);

    expect(summary.total).toBeCloseTo(187.89, 2);
    expect(summary.compareAtTotal).toBeCloseTo(238.81, 2);
    expect(summary.savings).toBeCloseTo(50.92, 2);
  });

  it("returns zero totals when nothing is selected", () => {
    const lineItems = getLineItems(PRODUCTS, {});
    const summary = calculateSummary(lineItems);

    expect(lineItems).toHaveLength(0);
    expect(summary.total).toBe(0);
    expect(summary.savings).toBe(0);
  });

  it("increases total when a quantity increases", () => {
    const before = calculateSummary(getLineItems(PRODUCTS, SEED_QUANTITIES));
    const after = calculateSummary(
      getLineItems(PRODUCTS, {
        ...SEED_QUANTITIES,
        "microsd-256:microsd-256": 3,
      })
    );
    expect(after.total).toBeGreaterThan(before.total);
  });

  it("uses bundle-style per-quantity price override instead of naive multiplication", () => {
    const lineItems = getLineItems(PRODUCTS, { "cam-pan-v3:white": 2 });
    const camPanLine = lineItems.find((i) => i.product.id === "cam-pan-v3");
    expect(camPanLine?.lineTotal).toBe(47.98); // not 34.98 * 2 = 69.96
  });
});
