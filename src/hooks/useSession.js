import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants';

const DEFAULT_SESSION = {
  checkedIn: [],
  teams: { A: [], B: [] },
  mode: 'none',
  history: [],
};

export function useSession() {
  const [session, setSession] = useLocalStorage(STORAGE_KEYS.session, DEFAULT_SESSION);

  const toggleCheckIn = useCallback((playerId) => {
    setSession(prev => ({
      ...prev,
      checkedIn: prev.checkedIn.includes(playerId)
        ? prev.checkedIn.filter(id => id !== playerId)
        : [...prev.checkedIn, playerId],
    }));
  }, [setSession]);

  const randomizeTeams = useCallback(() => {
    setSession(prev => {
      const shuffled = [...prev.checkedIn].sort(() => Math.random() - 0.5);
      const mid = Math.ceil(shuffled.length / 2);
      return {
        ...prev,
        teams: { A: shuffled.slice(0, mid), B: shuffled.slice(mid) },
        mode: 'randomized',
      };
    });
  }, [setSession]);

  const startManualDraft = useCallback(() => {
    setSession(prev => ({
      ...prev,
      teams: { A: [], B: [] },
      mode: 'drafting',
    }));
  }, [setSession]);

  const assignToTeam = useCallback((playerId, team) => {
    setSession(prev => {
      const removeFrom = team === 'A' ? 'B' : 'A';
      return {
        ...prev,
        teams: {
          ...prev.teams,
          [removeFrom]: prev.teams[removeFrom].filter(id => id !== playerId),
          [team]: prev.teams[team].includes(playerId)
            ? prev.teams[team]
            : [...prev.teams[team], playerId],
        },
      };
    });
  }, [setSession]);

  const lockInGame = useCallback((players) => {
    setSession(prev => {
      const record = {
        id: crypto.randomUUID(),
        date: Date.now(),
        players: [...prev.checkedIn],
        teams: { ...prev.teams },
        playerCount: prev.checkedIn.length,
      };
      return {
        ...DEFAULT_SESSION,
        history: [record, ...(prev.history ?? [])],
      };
    });
    return session.checkedIn;
  }, [session, setSession]);

  return {
    session,
    toggleCheckIn,
    randomizeTeams,
    startManualDraft,
    assignToTeam,
    lockInGame,
  };
}
