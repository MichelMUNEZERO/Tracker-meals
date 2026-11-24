/**
 * Normalize Django API JSON shapes for the frontend.
 */

/**
 * @param {unknown} data
 * @returns {Record<string, unknown> | null}
 */
export function unwrapMealPlan(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const obj = /** @type {Record<string, unknown>} */ (data);
  if ('breakfast' in obj || 'lunch' in obj || 'dinner' in obj) {
    return {
      breakfast: Boolean(obj.breakfast),
      lunch: Boolean(obj.lunch),
      dinner: Boolean(obj.dinner),
      daysRemaining: Number(obj.daysRemaining ?? 0),
      totalDays: Number(obj.totalDays ?? 30),
      validUntil: obj.validUntil ?? null
    };
  }
  if (obj.mealPlan && typeof obj.mealPlan === 'object') {
    return unwrapMealPlan(obj.mealPlan);
  }
  return null;
}

/**
 * @param {unknown} data
 */
export function unwrapUser(data) {
  if (!data || typeof data !== 'object') return data;
  const obj = /** @type {Record<string, unknown>} */ (data);
  if (obj.user && typeof obj.user === 'object') {
    return normalizeUser(obj.user);
  }
  return normalizeUser(obj);
}

/**
 * @param {unknown} user
 */
export function normalizeUser(user) {
  if (!user || typeof user !== 'object') return user;
  const u = /** @type {Record<string, unknown>} */ ({ ...user });
  if (u.id != null) u.id = String(u.id);
  u.name = String(u.name ?? '').trim();
  u.email = String(u.email ?? '').trim();
  if (!u.name) {
    u.name = [u.first_name, u.last_name].filter(Boolean).join(' ').trim();
  }
  if (u.role != null) u.role = String(u.role).toLowerCase();
  if (!u.userType) {
    u.userType = u.role === 'user' ? 'customer' : 'staff';
  }
  if (u.registration_number == null && u.registrationNumber != null) {
    u.registration_number = u.registrationNumber;
  }
  if (u.registrationNumber == null && u.registration_number != null) {
    u.registrationNumber = u.registration_number;
  }
  if (u.created_at == null && u.createdAt != null) {
    u.created_at = u.createdAt;
  }
  const plan = unwrapMealPlan(u);
  if (plan) u.mealPlan = plan;
  return u;
}

/**
 * @param {unknown} data
 */
export function normalizeUsersList(data) {
  if (Array.isArray(data)) {
    return data.map((u) => normalizeUser(u));
  }
  if (data && typeof data === 'object' && Array.isArray(/** @type {{ users?: unknown[] }} */ (data).users)) {
    return /** @type {{ users: unknown[] }} */ (data).users.map((u) => normalizeUser(u));
  }
  return [];
}

/**
 * @param {unknown} data
 */
export function normalizeAttendanceList(data) {
  if (!Array.isArray(data)) return [];
  return data.map((row) => {
    const r = /** @type {Record<string, unknown>} */ (row);
    return {
      id: String(r.id ?? ''),
      userId: String(r.userId ?? r.user_id ?? ''),
      userName: String(r.userName ?? r.user_name ?? ''),
      date: String(r.date ?? ''),
      time: String(r.time ?? ''),
      type: String(r.type ?? r.mealType ?? ''),
      status: String(r.status ?? 'Present')
    };
  });
}

/**
 * @param {string} raw
 */
export function parseQrPayload(raw) {
  if (!raw) throw new Error('Invalid QR code format');
  if (typeof raw === 'object') return raw;
  try {
    return JSON.parse(String(raw));
  } catch {
    throw new Error('Invalid QR code format');
  }
}
