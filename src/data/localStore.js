import { readDeviceData, writeDeviceData } from './deviceData';

/** Same interface as the cloud store, backed by localStorage. Used when Firebase isn't configured. */
export function createLocalStore() {
  let snapshot = { values: readDeviceData(), ready: true };
  const listeners = new Set();

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    set(key, updater) {
      const value = updater(snapshot.values[key]);
      snapshot = { ...snapshot, values: { ...snapshot.values, [key]: value } };
      writeDeviceData(key, value);
      listeners.forEach(l => l());
    },
  };
}
