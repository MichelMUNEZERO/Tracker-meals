import { isPlainObject, readStoredJson } from './storage'

const storageKey = 'gatherly.programServiceDays'

export function getProgramServiceDays() {
  return readStoredJson(storageKey, isPlainObject) ?? {}
}

export function addProgramServiceDays(programName, daysToAdd) {
  if (!Number.isSafeInteger(daysToAdd) || daysToAdd < 1) {
    throw new Error('Enter a positive whole number of service days.')
  }

  const programDays = getProgramServiceDays()
  const currentDays = programDays[programName] ?? 0
  if (!Number.isSafeInteger(currentDays) || currentDays < 0 || daysToAdd > Number.MAX_SAFE_INTEGER - currentDays) {
    throw new Error('The program service-day total is invalid or too large.')
  }

  const updatedDays = currentDays + daysToAdd
  localStorage.setItem(storageKey, JSON.stringify({ ...programDays, [programName]: updatedDays }))
  return updatedDays
}
