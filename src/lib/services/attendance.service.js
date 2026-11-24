import { apiFetch, USE_MOCK } from './api.js';
import { normalizeAttendanceList, parseQrPayload } from './api-helpers.js';
import { mockAttendance } from './mock-data.js';
import { getCurrentMealWindow } from '$lib/utils/helpers.js';

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * @param {string} userId
 * @param {string} userName
 * @param {string} mealType
 */
export function buildQRPayload(userId, userName, mealType) {
  const timestamp = Date.now();
  return {
    userId,
    userName,
    mealType,
    timestamp,
    signature: `mock-sig-${timestamp}`
  };
}

export const attendanceService = {
  /** GET /api/attendance/?user= */
  getHistory: async (userId) => {
    if (USE_MOCK) {
      await delay();
      if (userId) {
        return mockAttendance.filter((a) => String(a.userId) === String(userId));
      }
      return [...mockAttendance];
    }
    const path = userId ? `/attendance/?user=${userId}` : '/attendance/';
    const data = await apiFetch(path);
    return normalizeAttendanceList(data);
  },

  /**
   * POST /api/attendance/qr/
   * @param {string} userId
   * @param {string} userName
   * @param {string} [mealType]
   */
  generateQR: async (userId, userName, mealType) => {
    const active = mealType || getCurrentMealWindow()?.type || 'Lunch';

    if (USE_MOCK) {
      await delay(300);
      return JSON.stringify(buildQRPayload(userId, userName, active));
    }

    const payload = await apiFetch('/attendance/qr/', {
      method: 'POST',
      body: JSON.stringify({ user_id: userId, meal_type: active })
    });
    return JSON.stringify(payload);
  },

  /**
   * POST /api/attendance/verify/
   * @param {string} rawPayload
   */
  verifyScan: async (rawPayload) => {
    if (USE_MOCK) {
      await delay(600);
      const parsed = parseQrPayload(rawPayload);
      const active = getCurrentMealWindow();
      if (!active) throw new Error('No meal session is active right now');

      if (parsed.mealType && parsed.mealType !== active.type) {
        throw new Error(`This QR is for ${parsed.mealType}, not ${active.type}`);
      }

      return {
        success: true,
        user: {
          id: parsed.userId,
          name: parsed.userName || 'Guest'
        },
        mealType: parsed.mealType || active.type
      };
    }

    const payload = parseQrPayload(rawPayload);
    const data = await apiFetch('/attendance/verify/', {
      method: 'POST',
      body: JSON.stringify({ payload })
    });

    return {
      success: data.success !== false,
      user: {
        id: String(data.user?.id ?? ''),
        name: data.user?.name || 'Guest'
      },
      mealType: data.mealType,
      record: data.record
    };
  }
};
