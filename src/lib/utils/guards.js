import { goto } from '$app/navigation';
import { get } from 'svelte/store';
import { authStore } from '$lib/stores/auth.js';
import { ROLES } from './constants.js';

/**
 * Default app home route for a role (authenticated users).
 * @param {string | null | undefined} role
 * @returns {string}
 */
export function getRoleHomePath(role) {
  if (role === ROLES.ADMIN) return '/admin';
  if (role === ROLES.SCANNER) return '/scanner';
  return '/dashboard';
}

/**
 * Marketing site home for guests; role dashboard when signed in.
 * @param {{ isAuthenticated?: boolean, role?: string | null } | null | undefined} authState
 * @returns {string}
 */
export function getAuthHomePath(authState) {
  if (!authState?.isAuthenticated) return '/';
  return getRoleHomePath(authState.role);
}

/**
 * Client-side route guard. Server hooks should mirror this when Django auth exists.
 * @param {string} requiredRole
 * @param {string} [redirectTo='/login']
 * @returns {boolean}
 */
export function requireRole(requiredRole, redirectTo = '/login') {
  const state = get(authStore);

  if (!state.isAuthenticated) {
    goto(redirectTo);
    return false;
  }

  if (state.role !== requiredRole) {
    goto(getRoleHomePath(state.role));
    return false;
  }

  return true;
}

/**
 * @param {string[]} allowedRoles
 */
export function requireAnyRole(allowedRoles, redirectTo = '/login') {
  const state = get(authStore);

  if (!state.isAuthenticated) {
    goto(redirectTo);
    return false;
  }

  if (!allowedRoles.includes(state.role)) {
    goto(getRoleHomePath(state.role));
    return false;
  }

  return true;
}
