import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getSystemTheme,
  readStoredPreference,
  resolveTheme
} from '$lib/theme.js';

/** @typedef {import('$lib/theme.js').ThemePreference} ThemePreference */
/** @typedef {import('$lib/theme.js').ResolvedTheme} ResolvedTheme */

/** @type {import('svelte/store').Writable<{ preference: ThemePreference, resolved: ResolvedTheme }>} */
const theme = writable({
  preference: 'system',
  resolved: 'light'
});

/** @type {MediaQueryList | null} */
let systemQuery = null;

/** @type {(() => void) | null} */
let systemListener = null;

function syncFromPreference(preference) {
  const resolved = resolveTheme(preference);
  applyTheme(resolved);
  theme.set({ preference, resolved });
}

function attachSystemListener() {
  if (!browser || systemQuery) return;

  systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
  systemListener = () => {
    if (get(theme).preference === 'system') {
      syncFromPreference('system');
    }
  };
  systemQuery.addEventListener('change', systemListener);
}

function detachSystemListener() {
  if (systemQuery && systemListener) {
    systemQuery.removeEventListener('change', systemListener);
  }
  systemQuery = null;
  systemListener = null;
}

export const themeStore = {
  subscribe: theme.subscribe,

  /** Sync store with DOM (blocking script already applied theme). Call once on app load. */
  init() {
    if (!browser) return () => {};

    const preference = readStoredPreference();
    syncFromPreference(preference);
    attachSystemListener();

    return () => {
      detachSystemListener();
    };
  },

  /** @param {ThemePreference} preference */
  setPreference(preference) {
    if (!browser) return;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      /* private mode / quota */
    }

    syncFromPreference(preference);
  },

  /** @returns {ResolvedTheme} */
  getResolved() {
    return get(theme).resolved;
  },

  /** @returns {ThemePreference} */
  getPreference() {
    return get(theme).preference;
  },

  /** Cycle system → light → dark → system (for compact toggle). */
  cyclePreference() {
    const order = /** @type {const} */ (['system', 'light', 'dark']);
    const current = get(theme).preference;
    const next = order[(order.indexOf(current) + 1) % order.length];
    themeStore.setPreference(next);
  }
};

if (browser) {
  const preference = readStoredPreference();
  theme.set({ preference, resolved: resolveTheme(preference) });
}
