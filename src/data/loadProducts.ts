import type { Product } from "../types";
import localProducts from "./products.json";

const API_URL = "http://localhost:4000/api/products";
const FETCH_TIMEOUT_MS = 800;

/**
 * Tries the optional bonus API first (see /server). If it's not running —
 * which is expected, since it's a bonus and not required — falls back
 * instantly to the bundled local JSON so the app always works standalone.
 */
export async function loadProducts(): Promise<Product[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    const res = await fetch(API_URL, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error("API responded with an error");
    return (await res.json()) as Product[];
  } catch {
    return localProducts as Product[];
  }
}
