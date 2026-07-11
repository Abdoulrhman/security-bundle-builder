import "@testing-library/jest-dom";

// jsdom 29 + vitest 4 environment may not provide a fully functional
// localStorage. Patch it with a minimal in-memory implementation so
// persistence tests can verify reads/writes without file-system access.
if (typeof localStorage === "undefined" || typeof localStorage.getItem !== "function") {
  const store: Record<string, string> = {};
  Object.defineProperty(globalThis, "localStorage", {
    value: {
      getItem: (k: string) => store[k] ?? null,
      setItem: (k: string, v: string) => { store[k] = v; },
      removeItem: (k: string) => { delete store[k]; },
      clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
      get length() { return Object.keys(store).length; },
    },
    writable: true,
  });
}
