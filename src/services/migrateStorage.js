// The app used to save its data under "kamuta.*" and "mytrack.*". Move anything still stored
// under the old names to "gatherly.*" so renaming the app loses no members,
// orders, scans or sign-ins. Data already saved under a new name is kept.
const oldPrefixes = ['kamuta.', 'mytrack.']
const newPrefix = 'gatherly.'

export function migrateStorage(storage) {
  const oldKeys = Array.from({ length: storage.length }, (_, index) => storage.key(index))
    .filter((key) => oldPrefixes.some((prefix) => key.startsWith(prefix)))

  for (const oldKey of oldKeys) {
    const newKey = newPrefix + oldKey.slice(oldKey.indexOf('.') + 1)
    const value = storage.getItem(oldKey)
    // Remove first: a nearly full browser store cannot hold both copies.
    storage.removeItem(oldKey)
    if (storage.getItem(newKey) === null) storage.setItem(newKey, value)
  }
}
