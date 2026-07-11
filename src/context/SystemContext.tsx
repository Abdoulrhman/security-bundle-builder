import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product, QuantityMap, SystemConfig } from "../types";
import productsData from "../data/products.json";
import { loadProducts } from "../data/loadProducts";
import { SEED_ACTIVE_VARIANT, SEED_QUANTITIES } from "../data/seed";
import { getLineItems, calculateSummary, qtyKey, getQuantity } from "../utils/pricing";
import { loadSavedConfig, useSaveConfig } from "../hooks/usePersistence";

const INITIAL_PRODUCTS = productsData as Product[];

interface SystemContextValue {
  products: Product[];
  quantities: QuantityMap;
  activeStep: number;
  setActiveStep: (step: number) => void;
  activeVariantFor: (productId: string) => string;
  setActiveVariant: (productId: string, variantId: string) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  incrementQuantity: (productId: string, variantId: string) => void;
  decrementQuantity: (productId: string, variantId: string) => void;
  getQty: (productId: string, variantId: string) => number;
  lineItems: ReturnType<typeof getLineItems>;
  summary: ReturnType<typeof calculateSummary>;
  saveForLater: () => void;
  justSaved: boolean;
}

const SystemContext = createContext<SystemContextValue | undefined>(undefined);

function buildInitialState() {
  const saved = loadSavedConfig<SystemConfig>();
  if (saved) {
    return {
      quantities: saved.quantities,
      activeVariantByProduct: saved.activeVariantByProduct,
    };
  }
  return {
    quantities: SEED_QUANTITIES,
    activeVariantByProduct: SEED_ACTIVE_VARIANT,
  };
}

export function SystemProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(buildInitialState, []);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [quantities, setQuantities] = useState<QuantityMap>(initial.quantities);
  const [activeVariantByProduct, setActiveVariantByProduct] = useState<
    Record<string, string>
  >(initial.activeVariantByProduct);
  const [activeStep, setActiveStep] = useState(1);
  const [justSaved, setJustSaved] = useState(false);
  const saveConfig = useSaveConfig<SystemConfig>();

  useEffect(() => {
    let cancelled = false;
    loadProducts().then((loaded) => {
      if (!cancelled) setProducts(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeVariantFor = (productId: string) => {
    if (activeVariantByProduct[productId]) return activeVariantByProduct[productId];
    const product = products.find((p) => p.id === productId);
    return product?.variants?.[0]?.id ?? productId;
  };

  const setActiveVariant = (productId: string, variantId: string) => {
    setActiveVariantByProduct((prev) => ({ ...prev, [productId]: variantId }));
  };

  const setQuantity = (productId: string, variantId: string, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [qtyKey(productId, variantId)]: Math.max(0, quantity),
    }));
  };

  const incrementQuantity = (productId: string, variantId: string) => {
    const current = getQuantity(quantities, productId, variantId);
    setQuantity(productId, variantId, current + 1);
  };

  const decrementQuantity = (productId: string, variantId: string) => {
    const current = getQuantity(quantities, productId, variantId);
    setQuantity(productId, variantId, current - 1);
  };

  const getQty = (productId: string, variantId: string) =>
    getQuantity(quantities, productId, variantId);

  const lineItems = useMemo(
    () => getLineItems(products, quantities),
    [products, quantities]
  );
  const summary = useMemo(() => calculateSummary(lineItems), [lineItems]);

  const saveForLater = () => {
    saveConfig({
      quantities,
      activeVariantByProduct,
      savedAt: new Date().toISOString(),
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const value: SystemContextValue = {
    products,
    quantities,
    activeStep,
    setActiveStep,
    activeVariantFor,
    setActiveVariant,
    setQuantity,
    incrementQuantity,
    decrementQuantity,
    getQty,
    lineItems,
    summary,
    saveForLater,
    justSaved,
  };

  return (
    <SystemContext.Provider value={value}>{children}</SystemContext.Provider>
  );
}

export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error("useSystem must be used within a SystemProvider");
  return ctx;
}
