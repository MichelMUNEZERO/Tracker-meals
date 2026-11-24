import { browser } from '$app/environment';
import { apiFetch, USE_MOCK } from './api.js';

const FEEDBACK_STORAGE_KEY = 'michel_service_feedback_v1';

const initialMockFeedbacks = [
  {
    id: 'fb1',
    userName: 'Michel Munezero',
    userEmail: 'michel@example.com',
    role: 'user',
    category: 'Food Quality',
    rating: 5,
    comment: 'The lunch today was exceptional! Perfect portion size and delicious taste.',
    timestamp: Date.now() - 1000 * 60 * 60 * 24 // 1 day ago
  },
  {
    id: 'fb2',
    userName: 'Scanner Agent',
    userEmail: 'scanner@trackers.com',
    role: 'scanner',
    category: 'Scanning App',
    rating: 4,
    comment: 'Camera scanner is highly responsive on mobile viewports. App load times are quick.',
    timestamp: Date.now() - 1000 * 60 * 60 * 4 // 4 hours ago
  },
  {
    id: 'fb3',
    userName: 'John Doe',
    userEmail: 'john@example.com',
    role: 'user',
    category: 'Service Speed',
    rating: 3,
    comment: 'Catering queue moved a bit slowly during peak hours (13:00 - 13:20). Food was great though.',
    timestamp: Date.now() - 1000 * 60 * 30 // 30 mins ago
  }
];

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const feedbackService = {
  /** GET /api/feedback/ */
  getAll: async () => {
    if (USE_MOCK) {
      await delay(300);
      if (!browser) return initialMockFeedbacks;
      
      try {
        const stored = localStorage.getItem(FEEDBACK_STORAGE_KEY);
        if (stored) {
          return JSON.parse(stored);
        } else {
          localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(initialMockFeedbacks));
          return initialMockFeedbacks;
        }
      } catch {
        return initialMockFeedbacks;
      }
    }
    
    // Use the backend when available, but keep the dashboard usable if the
    // optional feedback endpoint is unavailable.
    try {
      return await apiFetch('/feedback/');
    } catch {
      if (browser) {
        try {
          const stored = localStorage.getItem(FEEDBACK_STORAGE_KEY);
          if (stored) return JSON.parse(stored);
        } catch {
          // Fall through to an empty dashboard when storage is unavailable.
        }
      }

      return [];
    }
  },

  /** POST /api/feedback/ */
  submitFeedback: async (payload) => {
    const feedbackItem = {
      id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      userName: payload.userName || 'Anonymous',
      userEmail: payload.userEmail || '',
      role: payload.role || 'user',
      category: payload.category || 'Other',
      rating: Number(payload.rating) || 5,
      comment: payload.comment || '',
      timestamp: Date.now()
    };

    if (USE_MOCK) {
      await delay(500);
      if (browser) {
        try {
          const current = await feedbackService.getAll();
          const updated = [feedbackItem, ...current];
          localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(updated));
          
          // Dispatch custom event for real-time update in active browser context/tabs
          window.dispatchEvent(new CustomEvent('feedback-updated', { detail: updated }));
          // Note: localStorage updates automatically trigger 'storage' events in OTHER tabs
        } catch (err) {
          throw new Error('Failed to save feedback locally');
        }
      }
      return feedbackItem;
    }

    // Call backend API when integrated
    return apiFetch('/feedback/', {
      method: 'POST',
      body: JSON.stringify(feedbackItem)
    });
  }
};
