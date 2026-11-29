const storageKey = 'mytrack.programServiceDays'

export function getProgramServiceDays() {
  const saved = localStorage.getItem(storageKey)
  if (!saved) return {}

  let programDays
  try {
    programDays = JSON.parse(saved)
  } catch {
    throw new Error('Saved program service-day data is invalid.')
  }

  if (!programDays || typeof programDays !== 'object' || Array.isArray(programDays)) {
    throw new Error('Saved program service-day data is invalid.')
  }

  return programDays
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
