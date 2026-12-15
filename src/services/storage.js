// Reads JSON saved in localStorage. If the value is broken or not in the
// expected shape, it is removed and null is returned, so pages fall back
// to their defaults instead of crashing.
export function readStoredJson(key, isValid) {
  const saved = localStorage.getItem(key)
  if (saved === null) return null

  try {
    const value = JSON.parse(saved)
    if (isValid(value)) return value
  } catch {
    // Fall through and clear the broken value below.
  }

  localStorage.removeItem(key)
  return null
}

export function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

export function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}
