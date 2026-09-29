import { browser } from '$app/environment';
import { get, writable } from 'svelte/store';
import { LOCALE_STORAGE_KEY, LOCALES, translate } from '$lib/i18n.js';

const DEFAULT_LOCALE = 'en';
const locale = writable(DEFAULT_LOCALE);

function parseLocale(value) {
  return LOCALES.some((option) => option.code === value) ? value : DEFAULT_LOCALE;
}

function readStoredLocale() {
  if (!browser) return DEFAULT_LOCALE;
  try {
    return parseLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return DEFAULT_LOCALE;
  }
}

export const localeStore = {
  subscribe: locale.subscribe,
  locales: LOCALES,

  init() {
    if (browser) locale.set(readStoredLocale());
    return () => {};
  },

  set(value) {
    const next = parseLocale(value);
    locale.set(next);
    if (browser) {
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Storage may be unavailable in private browsing.
      }
    }
  },

  get() {
    return get(locale);
  },

  t(key) {
    return translate(get(locale), key);
  }
};

export function t(key) {
  return translate(get(locale), key);
}
