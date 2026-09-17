import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';
import { USE_MOCK } from '$lib/services/api.js';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  role: null,
  sessionId: null
};

const storedAuth = browser ? localStorage.getItem('auth') : null;

function parseStoredAuth() {
  if (!storedAuth) return initialState;
  try {
    const parsed = JSON.parse(storedAuth);
    if (parsed.user?.id != null) {
      parsed.user.id = String(parsed.user.id);
    }
    return parsed;
  } catch {
    return initialState;
  }
}

const auth = writable(parseStoredAuth());
let expiryTimer;

function scheduleSessionExpiry(expiresAt) {
  if (expiryTimer) clearTimeout(expiryTimer);
  const delay = new Date(expiresAt || '').getTime() - Date.now();
  if (Number.isFinite(delay) && delay > 0) {
    expiryTimer = setTimeout(() => authStore.logout(), delay);
  }
}

if (browser) {
  auth.subscribe((value) => {
    if (value.isAuthenticated) {
      localStorage.setItem('auth', JSON.stringify(value));
    }
  });

  window.addEventListener('auth-expired', () => {
    const state = get(auth);
    if (expiryTimer) clearTimeout(expiryTimer);
    if (state.user?.id) {
      localStorage.removeItem(`active_session_${state.user.id}`);
    }
    auth.set(initialState);
  });
}

function generateSessionId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export const authStore = {
  subscribe: auth.subscribe,

  login: (userData, token, expiresAt = null) => {
    const sessionId = generateSessionId();
    const user = userData?.id != null ? { ...userData, id: String(userData.id) } : userData;

    auth.set({
      user,
      token,
      isAuthenticated: true,
      role: user.role || 'user',
      sessionId,
      expiresAt
    });
    scheduleSessionExpiry(expiresAt);

    if (browser && user?.id) {
      localStorage.setItem(`active_session_${user.id}`, sessionId);

      import('$lib/services/auth.service.js').then(({ authService }) => {
        authService.syncSession(sessionId).catch(() => {});
      });
    }
  },

  logout: async () => {
    const state = get(auth);

    if (expiryTimer) clearTimeout(expiryTimer);

    if (browser && state.user?.id) {
      localStorage.removeItem(`active_session_${state.user.id}`);
    }

    auth.set(initialState);

    if (browser) {
      localStorage.removeItem('auth');
    }

    try {
      const { authService } = await import('$lib/services/auth.service.js');
      await authService.logout();
    } catch {
      /* ignore logout API errors locally */
    }
  },

  initSessionListener: () => {
    if (!browser) return;

    const checkSession = async () => {
      const state = get(auth);
      if (!state.isAuthenticated || !state.user?.id) return;

      let shouldLogout = false;
      const activeGlobalSession = localStorage.getItem(`active_session_${state.user.id}`);

      if (activeGlobalSession && activeGlobalSession !== state.sessionId) {
        shouldLogout = true;
      }

      if (!shouldLogout && !USE_MOCK) {
        try {
          const { authService } = await import('$lib/services/auth.service.js');
          const data = await authService.getActiveSession(state.user.id);
          if (data?.activeSession && data.activeSession !== state.sessionId) {
            shouldLogout = true;
          }
        } catch {
          /* network errors ignored */
        }
      }

      if (shouldLogout) {
        authStore.logout();
      }
    };

    const interval = setInterval(checkSession, 5000);
    checkSession();

    window.addEventListener('storage', (event) => {
      const state = get(auth);
      if (state.isAuthenticated && state.user?.id && event.key === `active_session_${state.user.id}`) {
        checkSession();
      }
    });

    return () => clearInterval(interval);
  }
};

if (browser) scheduleSessionExpiry(get(auth).expiresAt);
