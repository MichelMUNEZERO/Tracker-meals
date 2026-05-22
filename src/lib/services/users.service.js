import { apiFetch, USE_MOCK } from './api.js';
import { normalizeUser, normalizeUsersList } from './api-helpers.js';
import { mockUsers } from './mock-data.js';

let mockUsersStore = [...mockUsers];

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const usersService = {
  /** GET /api/users/ */
  getAll: async () => {
    if (USE_MOCK) {
      await delay();
      return [...mockUsersStore];
    }
    const data = await apiFetch('/users/');
    return normalizeUsersList(data);
  },

  /** GET /api/users/:id/ */
  getById: async (id) => {
    if (USE_MOCK) {
      await delay();
      const user = mockUsersStore.find((u) => String(u.id) === String(id));
      if (!user) throw new Error('User not found');
      return user;
    }
    const data = await apiFetch(`/users/${id}/`);
    return normalizeUser(data);
  },

  /** PATCH /api/users/:id/ */
  update: async (id, payload) => {
    if (USE_MOCK) {
      await delay();
      mockUsersStore = mockUsersStore.map((u) =>
        String(u.id) === String(id) ? { ...u, ...payload } : u
      );
      const updated = mockUsersStore.find((u) => String(u.id) === String(id));
      if (!updated) throw new Error('User not found');
      return updated;
    }
    const data = await apiFetch(`/users/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });
    return normalizeUser(data);
  },

  /** POST /api/auth/password-reset/ */
  requestPasswordReset: async (email) => {
    if (USE_MOCK) {
      await delay(600);
      return { success: true, message: 'If an account exists, a reset link was sent.' };
    }
    return apiFetch('/auth/password-reset/', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  /** POST /api/auth/password-reset/confirm/ */
  resetPasswordWithToken: async (token, newPassword) => {
    if (USE_MOCK) {
      await delay(600);
      if (!token || newPassword.length < 8) {
        throw new Error('Invalid token or password too short');
      }
      return { success: true };
    }
    return apiFetch('/auth/password-reset/confirm/', {
      method: 'POST',
      body: JSON.stringify({ token, password: newPassword })
    });
  },

  /** POST /api/auth/change-password/ */
  changePassword: async (currentPassword, newPassword) => {
    if (USE_MOCK) {
      await delay(600);
      if (!currentPassword || newPassword.length < 8) {
        throw new Error('Please provide a valid current and new password (min 8 characters)');
      }
      return { success: true };
    }
    return apiFetch('/auth/change-password/', {
      method: 'POST',
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword
      })
    });
  },

  /** POST /api/users/:id/send-password-reset/ */
  adminSendPasswordReset: async (userId) => {
    if (USE_MOCK) {
      await delay(500);
      const user = mockUsersStore.find((u) => String(u.id) === String(userId));
      if (!user) throw new Error('User not found');
      return { success: true, email: user.email };
    }
    return apiFetch(`/users/${userId}/send-password-reset/`, { method: 'POST' });
  },

  /**
   * POST /api/users/bulk-import/
   * @param {{ users: object[], access: object, daysRemaining?: number, totalDays?: number }} payload
   */
  bulkImport: async (payload) => {
    if (USE_MOCK) {
      await delay(1200);
      return { success: true, created: payload.users?.length ?? 0, skipped: 0, errors: [] };
    }
    return apiFetch('/users/bulk-import/', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }
};
