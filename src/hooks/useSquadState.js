import { useCallback, useContext, useSyncExternalStore } from 'react';
import { StoreContext } from '../data/StoreContext';

export function useStoreSnapshot() {
  const store = useContext(StoreContext);
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
}

/**
 * One slice of the squad data, with a setter that takes an updater function.
 * @param {'players' | 'games' | 'ledger' | 'session'} key
 */
export function useSquadState(key) {
  const store = useContext(StoreContext);
  const value = useStoreSnapshot().values[key];
  const setValue = useCallback(updater => { store.set(key, updater); }, [store, key]);
  return [value, setValue];
}
