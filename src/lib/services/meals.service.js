import { apiFetch, USE_MOCK } from './api.js';
import { unwrapMealPlan } from './api-helpers.js';
import { mockUser } from './mock-data.js';

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** @type {Record<string, import('./mock-data.js').MealPlanConfig>} */
const mockMealPlans = {
  u1: { ...mockUser.mealPlan },
  u2: { breakfast: true, lunch: true, dinner: true, daysRemaining: 22, totalDays: 30 },
  u3: { breakfast: false, lunch: false, dinner: false, daysRemaining: 0, totalDays: 30 }
};

export const mealsService = {
  /** GET /api/users/:id/meal-plan/ */
  getPlanForUser: async (userId) => {
    if (USE_MOCK) {
      await delay();
      return (
        mockMealPlans[userId] || {
          breakfast: false,
          lunch: false,
          dinner: false,
          daysRemaining: 0,
          totalDays: 30
        }
      );
    }
    const data = await apiFetch(`/users/${userId}/meal-plan/`);
    const plan = unwrapMealPlan(data);
    if (!plan) throw new Error('Invalid meal plan response');
    return plan;
  },

  /** PUT /api/users/:id/meal-plan/ */
  updatePlanForUser: async (userId, plan) => {
    if (USE_MOCK) {
      await delay();
      mockMealPlans[userId] = { ...mockMealPlans[userId], ...plan };
      return mockMealPlans[userId];
    }
    const data = await apiFetch(`/users/${userId}/meal-plan/`, {
      method: 'PATCH',
      body: JSON.stringify(plan)
    });
    const updated = unwrapMealPlan(data);
    if (!updated) throw new Error('Invalid meal plan response');
    return updated;
  },

  /** GET /api/meal-plans/ */
  getAllPlans: async () => {
    if (USE_MOCK) {
      await delay();
      return { ...mockMealPlans };
    }
    return apiFetch('/meal-plans/');
  }
};
