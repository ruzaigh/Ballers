import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants';

export function useLedger() {
  const [transactions, setTransactions] = useLocalStorage(STORAGE_KEYS.ledger, []);

  const addAdjustment = useCallback((description, amount) => {
    setTransactions(prev => [
      { id: crypto.randomUUID(), date: Date.now(), type: 'adjustment', amount, description },
      ...prev,
    ]);
  }, [setTransactions]);

  const settleGamePayments = useCallback((game, payments, cost, players) => {
    setTransactions(prev => {
      const filtered = prev.filter(t => t.gameId !== game.id);
      const now = Date.now();
      const newTx = [];

      for (const [playerId, entry] of Object.entries(payments ?? {})) {
        if (entry?.paid && entry.amount > 0) {
          const player = players.find(p => p.id === playerId);
          newTx.push({
            id: crypto.randomUUID(),
            date: now,
            type: 'payment',
            amount: entry.amount,
            playerId,
            gameId: game.id,
            description: `${player?.name ?? 'Player'} — session payment`,
          });
        }
      }

      if (cost > 0) {
        newTx.push({
          id: crypto.randomUUID(),
          date: now,
          type: 'cost',
          amount: -cost,
          gameId: game.id,
          description: 'Session cost',
        });
      }

      return [...newTx, ...filtered];
    });
  }, [setTransactions]);

  const potBalance = transactions.reduce((sum, t) => sum + t.amount, 0);

  return { transactions, potBalance, addAdjustment, settleGamePayments };
}
