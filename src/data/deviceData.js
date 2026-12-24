import { DEFAULT_SESSION, STORAGE_KEYS } from '../constants';

const IMPORTED_KEY = 'sqm_imported';

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

/** The squad data held in this browser's localStorage. */
export function readDeviceData() {
  return {
    players: read(STORAGE_KEYS.players, []),
    games: read(STORAGE_KEYS.games, []),
    ledger: read(STORAGE_KEYS.ledger, []),
    session: { ...DEFAULT_SESSION, ...read(STORAGE_KEYS.session, {}) },
  };
}

export function writeDeviceData(key, value) {
  try { localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value)); }
  catch { /* storage full */ }
}

export function hasContent({ players, games, ledger, session }) {
  return [players, games, ledger, session.history].some(list => list.length > 0);
}

/** Whether this device's pre-login data has already been dealt with. */
export function isDeviceDataImported() {
  return read(IMPORTED_KEY, false) === true;
}

export function markDeviceDataImported() {
  try { localStorage.setItem(IMPORTED_KEY, 'true'); }
  catch { /* storage full */ }
}
