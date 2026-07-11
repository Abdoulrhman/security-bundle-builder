import { useCallback } from "react";

const STORAGE_KEY = "security-system-config-v1";

export function loadSavedConfig<T>(): T | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function useSaveConfig<T>() {
  return useCallback((config: T) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
      return true;
    } catch {
      return false;
    }
  }, []);
}

export function clearSavedConfig() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* no-op */
  }
}
