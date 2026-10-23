import { apiFetch, USE_MOCK } from './api.js';
import { normalizeUser, normalizeUsersList, unwrapUser } from './api-helpers.js';
import { mockUsers } from './mock-data.js';

let mockUsersStore = [...mockUsers];

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const usersService = {
  /** GET /api/users/ */
  getAll: async (filters = {}) => {
    if (USE_MOCK) {
      await delay();
      let result = [...mockUsersStore];
      if (filters.role) {
        result = result.filter((user) => String(user.role).toLowerCase() === String(filters.role).toLowerCase());
      }
      if (filters.status) {
        result = result.filter((user) => String(user.status).toLowerCase() === String(filters.status).toLowerCase());
      }
      return result;
    }
    const params = new URLSearchParams();
    if (filters.role) params.set('role', filters.role);
    if (filters.status) params.set('status', filters.status);
    const query = params.toString();
    const data = await apiFetch(query ? `/users/?${query}` : '/users/');
    return normalizeUsersList(data);
  },

  /** POST /api/users/create/ */
  createUser: async (payload) => {
    if (USE_MOCK) {
      await delay();
      const created = {
        id: String(Date.now()),
        name: payload.name,
        email: payload.email,
        phone: payload.phone || '',
        registration_number: payload.registration_number || '',
        role: payload.role || 'user',
        status: payload.status || 'Active',
        plan: 'B/L',
        created_at: new Date().toISOString(),
        mealPlan: {
          breakfast: true,
          lunch: true,
          dinner: false,
          daysRemaining: 30,
          totalDays: 30
        }
      };
      mockUsersStore = [created, ...mockUsersStore];
      return created;
    }
    const data = await apiFetch('/users/create/', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    return normalizeUser(data.user || data);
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
    return unwrapUser(data);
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
    return unwrapUser(data);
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
      body: JSON.stringify({
        token,
        new_password: newPassword,
        confirm_password: newPassword,
        password: newPassword
      })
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
      return {
        success: true,
        created: payload.previewCount ?? payload.users?.length ?? 0,
        skipped: 0,
        errors: []
      };
    }
    const formData = new FormData();
    const file = payload.file;

    if (!file) {
      throw new Error('A spreadsheet file is required for bulk import');
    }

    formData.append('file', file);
    if (payload.access) formData.append('access', JSON.stringify(payload.access));
    if (payload.daysRemaining != null) formData.append('daysRemaining', String(payload.daysRemaining));
    if (payload.totalDays != null) formData.append('totalDays', String(payload.totalDays));

    return apiFetch('/users/bulk-import/', {
      method: 'POST',
      body: formData
    });
  }
};
