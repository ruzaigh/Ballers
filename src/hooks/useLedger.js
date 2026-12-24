import { useCallback } from 'react';
import { useSquadState } from './useSquadState';

export function useLedger() {
  const [transactions, setTransactions] = useSquadState('ledger');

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
      // Ids derive from the game so settling it on two devices can't count it twice.
      const newTx = [];

      for (const [playerId, entry] of Object.entries(payments ?? {})) {
        if (entry?.paid && entry.amount > 0) {
          const player = players.find(p => p.id === playerId);
          newTx.push({
            id: `${game.id}_${playerId}`,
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
          id: `${game.id}_cost`,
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
