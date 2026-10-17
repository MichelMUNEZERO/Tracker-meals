import { apiFetch } from './api.js';

export const chatService = {
  send: (messages) => apiFetch('/chat/', {
    method: 'POST',
    body: JSON.stringify({ messages })
  })
};