// One place for every call to the backend. Pages call `apiRequest` instead of
// `fetch`, so time limits and error messages work the same everywhere.
// Set VITE_API_URL in a .env file once the backend exists.
const baseUrl = (import.meta.env?.VITE_API_URL ?? '').replace(/\/$/, '')
const defaultTimeoutMs = 15000

export class ApiError extends Error {
  constructor(message, { status = 0, data = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

function messageForStatus(status) {
  if (status === 401) return 'Your session has ended. Please sign in again.'
  if (status === 403) return 'You do not have permission to do this.'
  if (status === 404) return 'The requested item was not found.'
  if (status >= 500) return 'The server had a problem. Please try again in a moment.'
  return 'The request could not be completed.'
}

export async function apiRequest(path, { method = 'GET', body, timeoutMs = defaultTimeoutMs, fetchImpl = fetch } = {}) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new ApiError('You are offline. Check your internet connection and try again.')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)

  let response
  try {
    response = await fetchImpl(`${baseUrl}${path}`, {
      method,
      headers: body === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: 'include',
      signal: controller.signal,
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw new ApiError('The server took too long to answer. Please try again.')
    throw new ApiError('Could not reach the server. Check your internet connection and try again.')
  } finally {
    clearTimeout(timer)
  }

  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
  }

  if (!response.ok) {
    const serverMessage = data && typeof data === 'object' && typeof data.message === 'string' ? data.message : ''
    throw new ApiError(serverMessage || messageForStatus(response.status), { status: response.status, data })
  }
  return data
}
