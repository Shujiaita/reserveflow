import { useEffect, useState } from "react";
import type { SortOrder } from "../types/reservation";

const STORAGE_KEY = "reserveflow-settings";

export interface AppSettings {
  defaultSortOrder: SortOrder;
  autoSync: boolean;
  theme: "light" | "dark";
}

const DEFAULT_SETTINGS: AppSettings = {
  defaultSortOrder: "timeAsc",
  autoSync: true,
  theme: "light",
};

const getSystemTheme = (): "light" | "dark" =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

const loadSettings = (): AppSettings => {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored
      ? { ...DEFAULT_SETTINGS, ...(JSON.parse(stored) as Partial<AppSettings>) }
      : { ...DEFAULT_SETTINGS, theme: getSystemTheme() };
  } catch {
    return { ...DEFAULT_SETTINGS, theme: getSystemTheme() };
  }
};

const saveSettings = (settings: AppSettings) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
};

export const useAppSettings = () => {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const setDefaultSortOrder = (value: SortOrder) => {
    setSettings((current) => ({ ...current, defaultSortOrder: value }));
  };

  const setAutoSync = (value: boolean) => {
    setSettings((current) => ({ ...current, autoSync: value }));
  };

  const setTheme = (value: "light" | "dark") => {
    setSettings((current) => ({ ...current, theme: value }));
  };

  return {
    settings,
    setDefaultSortOrder,
    setAutoSync,
    setTheme,
  };
};
