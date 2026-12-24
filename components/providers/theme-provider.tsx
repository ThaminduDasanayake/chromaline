"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  parseTheme,
  THEME_COOKIE_KEY,
  THEME_COOKIE_MAX_AGE,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

export type { Theme };

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_CHANGE_EVENT = "chromaline-theme-change";

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = parseTheme(localStorage.getItem(THEME_STORAGE_KEY));
    if (stored) return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  mql.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    mql.removeEventListener("change", callback);
  };
}

function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    root.style.colorScheme = "light";
  }
  document.cookie = `${THEME_COOKIE_KEY}=${theme}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; samesite=lax`;
}

export function ThemeProvider({
  children,
  initialTheme = "light",
}: {
  children: React.ReactNode;
  initialTheme?: Theme;
}) {
  const getServerSnapshot = useCallback(() => initialTheme, [initialTheme]);
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerSnapshot);

  useEffect(() => {
    // Apply the live client theme instead of a stale hydration snapshot so the
    // pre-paint inline script is never briefly overwritten.
    applyTheme(getThemeSnapshot());
  }, [theme]);

  const setTheme = (next: Theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore
    }
    applyTheme(next);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ForcedThemeProvider({
  theme,
  children,
}: {
  theme: Theme;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      theme,
      setTheme: () => {},
      toggleTheme: () => {},
      isDark: theme === "dark",
    }),
    [theme]
  );

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark = theme === "dark";
      if (root.classList.contains("dark") !== dark) root.classList.toggle("dark", dark);
      if (root.classList.contains("light") !== !dark) root.classList.toggle("light", !dark);
      if (root.dataset.theme !== theme) root.dataset.theme = theme;
      if (root.style.colorScheme !== theme) root.style.colorScheme = theme;
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });

    return () => observer.disconnect();
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

/**
 * Hook for component documentation previews.
 * - Defaults to the global theme.
 * - Toggling theme locally only changes the preview without affecting the rest of the application.
 * - Resets to follow the global theme if the header theme toggle is clicked.
 */
export function useComponentTheme<T extends string = Theme>(initialOverride?: T) {
  const { theme: globalTheme } = useTheme();
  const [overrideTheme, setOverrideTheme] = useState<T | null>(initialOverride ?? null);
  const [prevGlobalTheme, setPrevGlobalTheme] = useState(globalTheme);

  if (prevGlobalTheme !== globalTheme) {
    setPrevGlobalTheme(globalTheme);
    setOverrideTheme(null);
  }

  const theme = (overrideTheme ?? globalTheme) as T;

  return [theme, setOverrideTheme] as const;
}
