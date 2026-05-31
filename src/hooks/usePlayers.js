import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants';
import { getPlayerTotals } from '../utils/points';

export function usePlayers(games = []) {
  const [players, setPlayers] = useLocalStorage(STORAGE_KEYS.players, []);

  const addPlayer = useCallback((name, position) => {
    const player = {
      id: crypto.randomUUID(),
      name: name.trim(),
      position,
      joinedAt: Date.now(),
      streak: 0,
    };
    setPlayers(prev => [...prev, player]);
    return player;
  }, [setPlayers]);

  const updatePlayer = useCallback((id, updates) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, [setPlayers]);

  const removePlayer = useCallback((id) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  }, [setPlayers]);

  const playersWithStats = players.map((p, i) => ({
    ...p,
    colorIndex: i,
    ...getPlayerTotals(p.id, games),
  }));

  return { players: playersWithStats, addPlayer, updatePlayer, removePlayer };
}
