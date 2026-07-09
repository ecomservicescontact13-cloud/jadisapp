import type AsyncStorageType from "@react-native-async-storage/async-storage";

let AsyncStorage: typeof AsyncStorageType | null = null;

function getAsyncStorage(): typeof AsyncStorageType {
  if (!AsyncStorage) {
    // Native-only import, deferred so it never executes during SSR.
    AsyncStorage = require("@react-native-async-storage/async-storage").default;
  }
  if (!AsyncStorage) {
    throw new Error("AsyncStorage could not be loaded");
  }
  return AsyncStorage;
}

function isReactNative(): boolean {
  return typeof navigator !== "undefined" && navigator.product === "ReactNative";
}

function isWebRuntime(): boolean {
  return typeof window !== "undefined";
}

function safeGetItem(name: string): string | null {
  if (!isWebRuntime()) return null;
  try {
    return window.localStorage.getItem(name);
  } catch {
    return null;
  }
}

function safeSetItem(name: string, value: string): void {
  if (!isWebRuntime()) return;
  try {
    window.localStorage.setItem(name, value);
  } catch {
    // ignore quota / private mode errors
  }
}

function safeRemoveItem(name: string): void {
  if (!isWebRuntime()) return;
  try {
    window.localStorage.removeItem(name);
  } catch {
    // ignore
  }
}

/**
 * Cross-platform storage backend for Zustand persistence.
 *
 * - Native (iOS/Android): uses AsyncStorage
 * - Web runtime: uses localStorage
 * - SSR / static render: silently no-ops so the server does not crash
 */
export const appStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (isReactNative()) {
      try {
        return await getAsyncStorage().getItem(name);
      } catch (error) {
        console.warn(`[storage] getItem failed for ${name}:`, error);
        return null;
      }
    }
    return safeGetItem(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    if (isReactNative()) {
      try {
        await getAsyncStorage().setItem(name, value);
      } catch (error) {
        console.warn(`[storage] setItem failed for ${name}:`, error);
      }
      return;
    }
    safeSetItem(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    if (isReactNative()) {
      try {
        await getAsyncStorage().removeItem(name);
      } catch (error) {
        console.warn(`[storage] removeItem failed for ${name}:`, error);
      }
      return;
    }
    safeRemoveItem(name);
  },
};
