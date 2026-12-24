import { collection, doc, onSnapshot, writeBatch } from 'firebase/firestore';
import { DEFAULT_SESSION } from '../constants';
import {
  hasContent, isDeviceDataImported, markDeviceDataImported, readDeviceData,
} from './deviceData';

const newestFirst = (a, b) => b.date - a.date;

// Firestore layout, all under users/{uid}:
//   players/{id}, games/{id}, ledger/{id}, history/{id}   one document per item
//   state/session                                         the check-in / draft in progress
const COLLECTIONS = {
  players: (a, b) => a.joinedAt - b.joinedAt,
  games: newestFirst,
  ledger: newestFirst,
  history: newestFirst,
};
const SOURCES = [...Object.keys(COLLECTIONS), 'session'];
const MAX_BATCH = 400;

/** Fields of `next` that differ from `prev`, or null if a field was removed (needs a full overwrite). */
function changedFields(prev, next) {
  if (Object.keys(prev).some(k => next[k] === undefined && prev[k] !== undefined)) return null;
  return Object.keys(next).filter(k => next[k] !== undefined && next[k] !== prev[k]);
}

/**
 * Holds one user's squad data, kept in step with Firestore.
 * `set(key, updater)` works like a React state setter; only the documents and fields
 * the updater actually changed are written, so devices don't overwrite each other.
 */
export function createCloudStore(db, uid) {
  const raw = { players: [], games: [], ledger: [], history: [], session: {} };
  const meta = {}; // per source: { fromCache, hasPendingWrites }
  const listeners = new Set();
  let error = null;
  let importChoice = null;
  let importChecked = isDeviceDataImported();
  let ready = false;
  let snapshot;

  const userDoc = (...path) => doc(db, 'users', uid, ...path);

  function publish() {
    const values = {
      players: raw.players,
      games: raw.games,
      ledger: raw.ledger,
      session: { ...DEFAULT_SESSION, ...raw.session, history: raw.history },
    };
    const metas = SOURCES.map(s => meta[s]);
    const loaded = metas.every(Boolean);
    const confirmed = loaded && metas.every(m => !m.fromCache);
    const pending = metas.some(m => m?.hasPendingWrites);
    // An empty cache doesn't mean an empty account, so wait for the server in that case.
    ready ||= confirmed || (loaded && hasContent(values));
    snapshot = { values, ready, error, pending, online: confirmed, importChoice };
    listeners.forEach(l => l());
    if (confirmed && !pending && !importChecked) checkDeviceData(values);
  }

  /** Commits writes ([ref, data, options] or [ref] to delete); resolves true once the server has them. */
  async function commit(writes) {
    try {
      const batches = [];
      for (let i = 0; i < writes.length; i += MAX_BATCH) {
        const batch = writeBatch(db);
        for (const [ref, data, options] of writes.slice(i, i + MAX_BATCH)) {
          if (!data) batch.delete(ref);
          else if (options) batch.set(ref, data, options);
          else batch.set(ref, data);
        }
        batches.push(batch.commit());
      }
      await Promise.all(batches);
      if (error) { error = null; publish(); }
      return true;
    } catch (e) {
      fail(e);
      return false;
    }
  }

  function fail(e) {
    console.error(e);
    error = e;
    publish();
  }

  function updateWrite(ref, prev, next) {
    const mergeFields = changedFields(prev, next);
    if (!mergeFields) return [[ref, next]];
    return mergeFields.length ? [[ref, next, { mergeFields }]] : [];
  }

  function collectionWrites(name, prev, next) {
    const before = new Map(prev.map(item => [item.id, item]));
    const writes = [];
    for (const item of next) {
      const old = before.get(item.id);
      before.delete(item.id);
      if (old === item) continue;
      const ref = userDoc(name, item.id);
      writes.push(...(old ? updateWrite(ref, old, item) : [[ref, item]]));
    }
    for (const id of before.keys()) writes.push([userDoc(name, id)]);
    return writes;
  }

  function set(key, updater) {
    const prev = snapshot.values[key];
    const next = updater(prev);
    let writes;
    if (key === 'session') {
      const { history, ...session } = next;
      writes = [
        ...updateWrite(userDoc('state', 'session'), raw.session, session),
        ...collectionWrites('history', raw.history, history),
      ];
      raw.session = session;
      raw.history = history;
    } else {
      writes = collectionWrites(key, prev, next);
      raw[key] = next;
    }
    publish();
    return writes.length ? commit(writes) : Promise.resolve(true);
  }

  /** Deals with squad data saved in this browser before the user had an account. */
  function checkDeviceData(account) {
    importChecked = true;
    const device = readDeviceData();
    if (!hasContent(device)) return;
    const missing = ['players', 'games', 'ledger'].some(key => {
      const ids = new Set(account[key].map(item => item.id));
      return device[key].some(item => !ids.has(item.id));
    });
    if (!hasContent(account)) {
      uploadDeviceData();
    } else if (missing) {
      const count = d => ({ players: d.players.length, games: d.games.length });
      importChoice = { device: count(device), account: count(account) };
      publish();
    } else {
      markDeviceDataImported();
    }
  }

  async function uploadDeviceData() {
    const device = readDeviceData();
    importChoice = null;
    const saved = await Promise.all(Object.keys(device).map(key => set(key, () => device[key])));
    // Only once the server has everything, so a failed upload is offered again next time.
    if (saved.every(Boolean)) markDeviceDataImported();
  }

  function keepAccountData() {
    importChoice = null;
    markDeviceDataImported();
    publish();
  }

  function dismissImport() {
    importChoice = null;
    publish();
  }

  /** Starts listening to Firestore; returns a function that stops. */
  function start() {
    const options = { includeMetadataChanges: true };
    const receive = (source, value, metadata) => {
      if (value) raw[source] = value;
      meta[source] = metadata;
      publish();
    };
    const stops = Object.entries(COLLECTIONS).map(([name, order]) =>
      onSnapshot(collection(db, 'users', uid, name), options, snap => {
        // Metadata-only events carry no new data.
        const changed = !meta[name] || snap.docChanges().length > 0;
        // Editing an item another device just deleted leaves a fragment with no id: it stays deleted.
        const items = () => snap.docs.map(d => d.data()).filter(item => item.id).sort(order);
        receive(name, changed && items(), snap.metadata);
      }, fail));
    stops.push(onSnapshot(userDoc('state', 'session'), options, snap => {
      receive('session', snap.data() ?? {}, snap.metadata);
    }, fail));
    return () => stops.forEach(stop => stop());
  }

  publish();

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    set,
    start,
    uploadDeviceData,
    keepAccountData,
    dismissImport,
  };
}
