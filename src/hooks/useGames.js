import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants';

export function useGames() {
  const [games, setGames] = useLocalStorage(STORAGE_KEYS.games, []);

  const addGame = useCallback((sessionRecord) => {
    const game = {
      id: crypto.randomUUID(),
      date: Date.now(),
      teamA: sessionRecord.teams?.A ?? [],
      teamB: sessionRecord.teams?.B ?? [],
      players: sessionRecord.players ?? [],
      scores: {},
      scored: false,
    };
    setGames(prev => [game, ...prev]);
    return game;
  }, [setGames]);

  const saveScores = useCallback((gameId, scores) => {
    setGames(prev => prev.map(g =>
      g.id === gameId ? { ...g, scores, scored: true } : g
    ));
  }, [setGames]);

  const savePayments = useCallback((gameId, payments, cost) => {
    setGames(prev => prev.map(g =>
      g.id === gameId ? { ...g, payments, cost, settled: true } : g
    ));
  }, [setGames]);

  const pendingGames = games.filter(g => !g.scored);
  const scoredGames = games.filter(g => g.scored);

  return { games, pendingGames, scoredGames, addGame, saveScores, savePayments };
}
