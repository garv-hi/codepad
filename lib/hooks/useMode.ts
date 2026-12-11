"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Mode = "dark" | "light";

const MODE_KEY = "kp-mode";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): Mode {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function getServerSnapshot(): Mode {
  return "dark";
}

export function useMode() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const toggle = useCallback(() => {
    const next: Mode = getSnapshot() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      // Ignore storage errors in restricted environments
    }
    listeners.forEach((listener) => listener());
  }, []);

  return { mode, toggle };
}
