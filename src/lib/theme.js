/** @typedef {'light' | 'dark' | 'system'} ThemePreference */
/** @typedef {'light' | 'dark'} ResolvedTheme */

export const THEME_STORAGE_KEY = 'theme-preference';

/** @type {ThemePreference[]} */
export const THEME_PREFERENCES = ['system', 'light', 'dark'];

/**
 * @param {string | null | undefined} value
 * @returns {ThemePreference}
 */
export function parseThemePreference(value) {
  if (value === 'light' || value === 'dark' || value === 'system') {
    return value;
  }
  return 'system';
}

/**
 * @returns {ResolvedTheme}
 */
export function getSystemTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * @param {ThemePreference} preference
 * @returns {ResolvedTheme}
 */
export function resolveTheme(preference) {
  if (preference === 'dark') return 'dark';
  if (preference === 'light') return 'light';
  return getSystemTheme();
}

/**
 * @param {ResolvedTheme} resolved
 */
export function applyTheme(resolved) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', resolved);
  document.documentElement.style.colorScheme = resolved;
}

/**
 * @returns {ThemePreference}
 */
export function readStoredPreference() {
  if (typeof localStorage === 'undefined') return 'system';
  try {
    return parseThemePreference(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'system';
  }
}
