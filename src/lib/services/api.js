import { browser } from '$app/environment';

const DEFAULT_API_BASE_URL = 'https://meal-server-s4fz.onrender.com/api';

/**
 * Toggle mock services vs real Django REST API.
 * Set VITE_USE_MOCK=false in .env when the backend is ready.
 */
export const USE_MOCK =
  import.meta.env.VITE_USE_MOCK === 'true';

/**
 * Backend integration point.
 * In production, set VITE_API_BASE_URL on Vercel to the Render API root.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? DEFAULT_API_BASE_URL : 'http://localhost:8000/api');

/**
 * Base fetch wrapper for Django REST API calls.
 * @param {string} path
 * @param {RequestInit & { token?: string }} [options]
 */
export async function apiFetch(path, options = {}) {
  const { token, headers: customHeaders, ...rest } = options;
  const isFormData = typeof FormData !== 'undefined' && rest.body instanceof FormData;

  const headers = {
    ...(customHeaders || {})
  };

  if (!isFormData && !headers['Content-Type'] && !headers['content-type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else if (browser) {
    try {
      const stored = localStorage.getItem('auth');
      if (stored) {
        const { token: storedToken } = JSON.parse(stored);
        if (storedToken) headers['Authorization'] = `Bearer ${storedToken}`;
      }
    } catch {
      /* ignore parse errors */
    }
  }

  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path}`;

  // Backend integration point — all authenticated API traffic goes through here
  const response = await fetch(url, {
    ...rest,
    headers,
    cache: rest.cache ?? 'no-store'
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      const detail = body.detail;
      if (typeof detail === 'string') message = detail;
      else if (Array.isArray(detail)) message = detail.join(' ');
      else message = body.message || body.error || message;
    } catch {
      /* use default message */
    }

    if (response.status === 401 && browser) {
      localStorage.removeItem('auth');
      window.dispatchEvent(new CustomEvent('auth-expired'));
    }

    throw new Error(message);
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  return response.text();
}
