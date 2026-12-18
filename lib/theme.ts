export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "chromaline-theme";
export const THEME_COOKIE_KEY = "chromaline-theme";
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function parseTheme(value: string | null | undefined): Theme | null {
  return value === "dark" || value === "light" ? value : null;
}
