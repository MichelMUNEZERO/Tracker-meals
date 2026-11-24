/** Shared app constants — safe for client and server imports */

export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  SCANNER: 'scanner'
};

export const MEAL_TYPES = {
  BREAKFAST: 'Breakfast',
  LUNCH: 'Lunch',
  DINNER: 'Dinner'
};

/** Matches Django MEAL_WINDOWS in meal_system/api_utils.py */
export const MEAL_WINDOWS = [
  { type: MEAL_TYPES.BREAKFAST, startHour: 6, startMinute: 0, endHour: 11, endMinute: 50 },
  { type: MEAL_TYPES.LUNCH, startHour: 12, startMinute: 0, endHour: 17, endMinute: 30 },
  { type: MEAL_TYPES.DINNER, startHour: 18, startMinute: 0, endHour: 22, endMinute: 0 }
];

/** Matches Django QR_EXPIRY_SECONDS */
export const QR_EXPIRY_SECONDS = 30;

export const PAGINATION_DEFAULT_SIZE = 10;
